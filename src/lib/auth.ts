import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'
import { NextRequest } from 'next/server'

const SALT_ROUNDS = 10
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-change-me'
const COOKIE_NAME = 'auth_token'

export interface JWTPayload {
    userId: string
    role: 'ADMIN' | 'STUDENT'
}

// Password hashing
export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, SALT_ROUNDS)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash)
}

// JWT generation
export function generateToken(payload: JWTPayload): string {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
}

// JWT verification
export function verifyToken(token: string): JWTPayload | null {
    try {
        return jwt.verify(token, JWT_SECRET) as JWTPayload
    } catch {
        return null
    }
}

// Get token from cookies (for API routes)
export async function getTokenFromCookies(): Promise<string | null> {
    const cookieStore = await cookies()
    const token = cookieStore.get(COOKIE_NAME)
    return token?.value || null
}

// Get authenticated user from request
export async function getAuthenticatedUser(request: NextRequest): Promise<JWTPayload | null> {
    const token = request.cookies.get(COOKIE_NAME)?.value
    if (!token) return null
    return verifyToken(token)
}

// Authenticate and verify role
export async function authenticateWithRole(
    request: NextRequest,
    allowedRoles: ('ADMIN' | 'STUDENT')[]
): Promise<{ user: JWTPayload | null; error: string | null; status: number }> {
    const user = await getAuthenticatedUser(request)

    if (!user) {
        return { user: null, error: 'Unauthenticated', status: 401 }
    }

    if (!allowedRoles.includes(user.role)) {
        return { user: null, error: 'Forbidden: Insufficient permissions', status: 403 }
    }

    return { user, error: null, status: 200 }
}

// Cookie utilities for setting JWT
export function getAuthCookieOptions() {
    return {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax' as const,
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
    }
}

export { COOKIE_NAME }
