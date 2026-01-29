import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyPassword, generateToken, getAuthCookieOptions, COOKIE_NAME } from '@/lib/auth'
import { successResponse, errorResponse, serverErrorResponse, unauthorizedResponse } from '@/lib/apiResponse'

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { email, password } = body

        // Validate required fields
        if (!email || !password) {
            return errorResponse('Missing required fields: email, password', 400)
        }

        // Find user by email
        const user = await prisma.user.findUnique({
            where: { email },
        })

        if (!user) {
            return unauthorizedResponse('Invalid email or password')
        }

        // Verify password
        const isValidPassword = await verifyPassword(password, user.password)

        if (!isValidPassword) {
            return unauthorizedResponse('Invalid email or password')
        }

        // Generate JWT token
        const token = generateToken({ userId: user.id, role: user.role as 'ADMIN' | 'STUDENT' })

        // Create response with cookie
        const response = successResponse({
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        })

        // Set HTTP-only cookie
        response.cookies.set(COOKIE_NAME, token, getAuthCookieOptions())

        return response
    } catch (error) {
        console.error('Login error:', error)
        return serverErrorResponse('Failed to login')
    }
}
