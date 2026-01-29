import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { authenticateWithRole } from '@/lib/auth'
import {
    createdResponse,
    errorResponse,
    unauthorizedResponse,
    forbiddenResponse,
    conflictResponse,
    serverErrorResponse
} from '@/lib/apiResponse'

// POST /api/opportunities/[id]/apply - Student only
export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: opportunityId } = await params

        // Authenticate and check role
        const { user, error, status } = await authenticateWithRole(request, ['STUDENT'])

        if (error) {
            if (status === 401) return unauthorizedResponse(error)
            if (status === 403) return forbiddenResponse(error)
        }

        if (!user) {
            return unauthorizedResponse('Authentication required')
        }

        // Check if opportunity exists
        const opportunity = await prisma.opportunity.findUnique({
            where: { id: opportunityId },
        })

        if (!opportunity) {
            return errorResponse('Opportunity not found', 404)
        }

        // Check if already applied
        const existingApplication = await prisma.application.findUnique({
            where: {
                userId_opportunityId: {
                    userId: user.userId,
                    opportunityId,
                },
            },
        })

        if (existingApplication) {
            return conflictResponse('You have already applied to this opportunity')
        }

        // Create application
        const application = await prisma.application.create({
            data: {
                userId: user.userId,
                opportunityId,
            },
        })

        return createdResponse(application)
    } catch (error) {
        console.error('Apply error:', error)
        return serverErrorResponse('Failed to apply to opportunity')
    }
}
