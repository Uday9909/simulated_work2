'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'

interface User {
    id: string
    name: string
    email: string
    role: 'ADMIN' | 'STUDENT'
}

export default function Navbar() {
    const [user, setUser] = useState<User | null>(null)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const router = useRouter()
    const pathname = usePathname()

    useEffect(() => {
        const checkUser = () => {
            const storedUser = localStorage.getItem('user')
            if (storedUser) {
                setUser(JSON.parse(storedUser))
            } else {
                setUser(null)
            }
        }

        checkUser()
        window.addEventListener('storage', checkUser)
        return () => window.removeEventListener('storage', checkUser)
    }, [pathname])

    const handleLogout = async () => {
        localStorage.removeItem('user')
        setUser(null)
        document.cookie = 'auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;'
        router.push('/')
        router.refresh()
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 nav-glass">
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-lg bg-corporate-gradient flex items-center justify-center shadow-lg shadow-corporate-blue/20">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h1 className="text-xl font-heading font-bold text-white">OpportunityHub</h1>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {user ? (
                            <>
                                <Link href="/" className="nav-link">
                                    Browse Opportunities
                                </Link>
                                <Link href={user.role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/student'} className="nav-link">
                                    Dashboard
                                </Link>
                                <div className="flex items-center gap-4">
                                    <span className="text-gray-300 text-sm">
                                        {user.name}
                                    </span>
                                    <button
                                        onClick={handleLogout}
                                        className="px-6 py-2 rounded-lg border border-corporate-blue/30 text-white hover:bg-corporate-blue/10 transition-colors"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link href="#domains" className="nav-link">Domains</Link>
                                <Link href="#how-it-works" className="nav-link">How It Works</Link>
                                <Link href="#stats" className="nav-link">About</Link>
                                <Link
                                    href="/auth/signup"
                                    className="px-6 py-2 rounded-lg bg-corporate-gradient font-medium text-sm text-white transition-all duration-300 hover:shadow-lg hover:shadow-corporate-blue/30"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-white p-2"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden pt-4 pb-2 border-t border-corporate-blue/20 mt-4 bg-corporate-dark/95 backdrop-blur-xl rounded-xl p-4 absolute left-4 right-4 top-20 border border-corporate-blue/20 shadow-2xl">
                        <div className="flex flex-col space-y-4">
                            {user ? (
                                <>
                                    <Link
                                        href="/"
                                        className="text-gray-300 hover:text-white font-medium"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        Browse Opportunities
                                    </Link>
                                    <Link
                                        href={user.role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/student'}
                                        className="text-gray-300 hover:text-white font-medium"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        Dashboard
                                    </Link>
                                    <button
                                        onClick={() => {
                                            handleLogout()
                                            setIsMenuOpen(false)
                                        }}
                                        className="text-left text-gray-300 hover:text-white font-medium"
                                    >
                                        Logout ({user.name})
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link href="#domains" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">Domains</Link>
                                    <Link href="#how-it-works" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">How It Works</Link>
                                    <Link href="#stats" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">About</Link>
                                    <Link
                                        href="/auth/signup"
                                        className="bg-corporate-gradient text-white px-4 py-2 rounded-lg font-medium text-center"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        Get Started
                                    </Link>
                                    <Link
                                        href="/auth/login"
                                        className="border border-corporate-blue/30 text-white px-4 py-2 rounded-lg font-medium text-center hover:bg-corporate-blue/10"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        Login
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    )
}
