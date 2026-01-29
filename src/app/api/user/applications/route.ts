import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { authenticateWithRole } from '@/lib/auth'
import {
    successResponse,
    unauthorizedResponse,
    forbiddenResponse,
    serverErrorResponse
} from '@/lib/apiResponse'

// GET /api/user/applications - Student only
export async function GET(request: NextRequest) {
    try {
        // Authenticate and check role
        const { user, error, status } = await authenticateWithRole(request, ['STUDENT'])

        if (error) {
            if (status === 401) return unauthorizedResponse(error)
            if (status === 403) return forbiddenResponse(error)
        }

        if (!user) {
            return unauthorizedResponse('Authentication required')
        }

        // Get applications with opportunity details
        const applications = await prisma.application.findMany({
            where: { userId: user.userId },
            orderBy: { appliedAt: 'desc' },
            include: {
                opportunity: {
                    include: {
                        creator: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                    },
                },
            },
        })

        return successResponse(applications)
    } catch (error) {
        console.error('Get applications error:', error)
        return serverErrorResponse('Failed to fetch applications')
    }
}
