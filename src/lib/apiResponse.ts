import { NextResponse } from 'next/server'

interface ApiResponse<T = unknown> {
    success: boolean
    data?: T
    error?: string
}

export function successResponse<T>(data: T, status: number = 200): NextResponse<ApiResponse<T>> {
    return NextResponse.json({ success: true, data }, { status })
}

export function errorResponse(error: string, status: number = 400): NextResponse<ApiResponse> {
    return NextResponse.json({ success: false, error }, { status })
}

export function createdResponse<T>(data: T): NextResponse<ApiResponse<T>> {
    return NextResponse.json({ success: true, data }, { status: 201 })
}

export function unauthorizedResponse(message: string = 'Unauthenticated'): NextResponse<ApiResponse> {
    return NextResponse.json({ success: false, error: message }, { status: 401 })
}

export function forbiddenResponse(message: string = 'Forbidden'): NextResponse<ApiResponse> {
    return NextResponse.json({ success: false, error: message }, { status: 403 })
}

export function conflictResponse(message: string = 'Resource already exists'): NextResponse<ApiResponse> {
    return NextResponse.json({ success: false, error: message }, { status: 409 })
}

export function serverErrorResponse(message: string = 'Internal server error'): NextResponse<ApiResponse> {
    return NextResponse.json({ success: false, error: message }, { status: 500 })
}
