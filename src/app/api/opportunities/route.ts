import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { authenticateWithRole } from '@/lib/auth'
import {
    successResponse,
    createdResponse,
    errorResponse,
    unauthorizedResponse,
    forbiddenResponse,
    serverErrorResponse
} from '@/lib/apiResponse'

// GET /api/opportunities - Public endpoint with optional domain filter
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const domain = searchParams.get('domain')

        const whereClause = domain && ['WEB', 'ML', 'CORE_CS'].includes(domain)
            ? { domain: domain as 'WEB' | 'ML' | 'CORE_CS' }
            : {}

        const opportunities = await prisma.opportunity.findMany({
            where: whereClause,
            orderBy: { createdAt: 'desc' },
            include: {
                creator: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        })

        return successResponse(opportunities)
    } catch (error) {
        console.error('Get opportunities error:', error)
        return serverErrorResponse('Failed to fetch opportunities')
    }
}

// POST /api/opportunities - Admin only
export async function POST(request: NextRequest) {
    try {
        // Authenticate and check role
        const { user, error, status } = await authenticateWithRole(request, ['ADMIN'])

        if (error) {
            if (status === 401) return unauthorizedResponse(error)
            if (status === 403) return forbiddenResponse(error)
        }

        if (!user) {
            return unauthorizedResponse('Authentication required')
        }

        const body = await request.json()
        const { title, company, description, domain, location, applicationLink } = body

        // Validate required fields
        if (!title || !company || !description || !domain || !location || !applicationLink) {
            return errorResponse(
                'Missing required fields: title, company, description, domain, location, applicationLink',
                400
            )
        }

        // Validate domain
        if (!['WEB', 'ML', 'CORE_CS'].includes(domain)) {
            return errorResponse('Invalid domain. Must be WEB, ML, or CORE_CS', 400)
        }

        // Create opportunity
        const opportunity = await prisma.opportunity.create({
            data: {
                title,
                company,
                description,
                domain,
                location,
                applicationLink,
                createdBy: user.userId,
            },
        })

        return createdResponse(opportunity)
    } catch (error) {
        console.error('Create opportunity error:', error)
        return serverErrorResponse('Failed to create opportunity')
    }
}
