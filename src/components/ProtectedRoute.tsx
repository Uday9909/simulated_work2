'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

interface User {
    id: string
    name: string
    email: string
    role: 'ADMIN' | 'STUDENT'
}

interface ProtectedRouteProps {
    children: React.ReactNode
    allowedRoles: ('ADMIN' | 'STUDENT')[]
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
    const [isLoading, setIsLoading] = useState(true)
    const [isAuthorized, setIsAuthorized] = useState(false)
    const router = useRouter()

    useEffect(() => {
        const checkAuth = () => {
            const storedUser = localStorage.getItem('user')

            if (!storedUser) {
                router.push('/auth/login')
                return
            }

            try {
                const user: User = JSON.parse(storedUser)

                if (!allowedRoles.includes(user.role)) {
                    // Redirect to appropriate dashboard based on role
                    if (user.role === 'ADMIN') {
                        router.push('/dashboard/admin')
                    } else {
                        router.push('/dashboard/student')
                    }
                    return
                }

                setIsAuthorized(true)
            } catch {
                localStorage.removeItem('user')
                router.push('/auth/login')
            } finally {
                setIsLoading(false)
            }
        }

        checkAuth()
    }, [allowedRoles, router])

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="flex flex-col items-center space-y-4">
                    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        )
    }

    if (!isAuthorized) {
        return null
    }

    return <>{children}</>
}
