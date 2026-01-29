import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { authenticateWithRole } from '@/lib/auth'
import {
    createdResponse,
    successResponse,
    errorResponse,
    unauthorizedResponse,
    forbiddenResponse,
    conflictResponse,
    serverErrorResponse
} from '@/lib/apiResponse'

// POST /api/opportunities/[id]/bookmark - Student only (toggle bookmark)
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

        // Check if already bookmarked
        const existingBookmark = await prisma.bookmark.findUnique({
            where: {
                userId_opportunityId: {
                    userId: user.userId,
                    opportunityId,
                },
            },
        })

        if (existingBookmark) {
            // Remove bookmark if it exists (toggle behavior)
            await prisma.bookmark.delete({
                where: { id: existingBookmark.id },
            })
            return successResponse({ bookmarked: false, message: 'Bookmark removed' })
        }

        // Create bookmark
        const bookmark = await prisma.bookmark.create({
            data: {
                userId: user.userId,
                opportunityId,
            },
        })

        return createdResponse({ bookmarked: true, bookmark })
    } catch (error) {
        console.error('Bookmark error:', error)
        return serverErrorResponse('Failed to bookmark opportunity')
    }
}
