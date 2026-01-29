import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword, generateToken, getAuthCookieOptions, COOKIE_NAME } from '@/lib/auth'
import { createdResponse, errorResponse, serverErrorResponse } from '@/lib/apiResponse'

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { name, email, password, role } = body

        // Validate required fields
        if (!name || !email || !password || !role) {
            return errorResponse('Missing required fields: name, email, password, role', 400)
        }

        // Validate role
        if (role !== 'ADMIN' && role !== 'STUDENT') {
            return errorResponse('Invalid role. Must be ADMIN or STUDENT', 400)
        }

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email },
        })

        if (existingUser) {
            return errorResponse('User with this email already exists', 409)
        }

        // Hash password
        const hashedPassword = await hashPassword(password)

        // Create user
        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role,
            },
        })

        // Generate JWT token
        const token = generateToken({ userId: user.id, role: user.role as 'ADMIN' | 'STUDENT' })

        // Create response with cookie
        const response = createdResponse({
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
        console.error('Signup error:', error)
        return serverErrorResponse('Failed to create user')
    }
}
