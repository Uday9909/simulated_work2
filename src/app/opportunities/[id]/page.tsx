'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

interface Opportunity {
    id: string
    title: string
    company: string
    description: string
    domain: string
    location: string
    applicationLink: string
    createdAt: string
    creator?: {
        id: string
        name: string
    }
}

interface User {
    id: string
    role: 'ADMIN' | 'STUDENT'
}

const domainLabels: Record<string, string> = {
    WEB: 'Web Development',
    ML: 'Machine Learning',
    CORE_CS: 'Core CS',
}

const domainColors: Record<string, string> = {
    WEB: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    ML: 'bg-purple-100 text-purple-800 border-purple-200',
    CORE_CS: 'bg-amber-100 text-amber-800 border-amber-200',
}

export default function OpportunityDetailPage() {
    const params = useParams()
    const router = useRouter()
    const [opportunity, setOpportunity] = useState<Opportunity | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [user, setUser] = useState<User | null>(null)
    const [isBookmarked, setIsBookmarked] = useState(false)
    const [isApplied, setIsApplied] = useState(false)
    const [actionLoading, setActionLoading] = useState<'bookmark' | 'apply' | null>(null)

    useEffect(() => {
        const storedUser = localStorage.getItem('user')
        if (storedUser) {
            setUser(JSON.parse(storedUser))
        }
    }, [])

    useEffect(() => {
        const fetchOpportunity = async () => {
            try {
                const response = await fetch(`/api/opportunities?id=${params.id}`)
                const data = await response.json()

                if (data.success && data.data) {
                    // Find the specific opportunity
                    const opp = data.data.find((o: Opportunity) => o.id === params.id)
                    if (opp) {
                        setOpportunity(opp)
                    }
                }
            } catch (error) {
                console.error('Failed to fetch opportunity:', error)
            } finally {
                setIsLoading(false)
            }
        }

        fetchOpportunity()
    }, [params.id])

    // Check bookmark and application status
    useEffect(() => {
        const checkStatus = async () => {
            if (!user || user.role !== 'STUDENT') return

            try {
                // Check bookmarks
                const bookmarksRes = await fetch('/api/user/bookmarks')
                const bookmarksData = await bookmarksRes.json()
                if (bookmarksData.success) {
                    const found = bookmarksData.data.some(
                        (b: { opportunityId: string }) => b.opportunityId === params.id
                    )
                    setIsBookmarked(found)
                }

                // Check applications
                const appsRes = await fetch('/api/user/applications')
                const appsData = await appsRes.json()
                if (appsData.success) {
                    const found = appsData.data.some(
                        (a: { opportunityId: string }) => a.opportunityId === params.id
                    )
                    setIsApplied(found)
                }
            } catch (error) {
                console.error('Failed to check status:', error)
            }
        }

        if (user) {
            checkStatus()
        }
    }, [user, params.id])

    const handleBookmark = async () => {
        if (!user) {
            router.push('/auth/login')
            return
        }

        setActionLoading('bookmark')
        try {
            const response = await fetch(`/api/opportunities/${params.id}/bookmark`, {
                method: 'POST',
            })
            const data = await response.json()
            if (data.success) {
                setIsBookmarked(data.data.bookmarked)
            }
        } catch (error) {
            console.error('Bookmark failed:', error)
        } finally {
            setActionLoading(null)
        }
    }

    const handleApply = async () => {
        if (!user) {
            router.push('/auth/login')
            return
        }

        setActionLoading('apply')
        try {
            const response = await fetch(`/api/opportunities/${params.id}/apply`, {
                method: 'POST',
            })
            const data = await response.json()
            if (data.success) {
                setIsApplied(true)
            } else if (data.error) {
                alert(data.error)
            }
        } catch (error) {
            console.error('Apply failed:', error)
        } finally {
            setActionLoading(null)
        }
    }

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="flex flex-col items-center space-y-4">
                    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-600">Loading opportunity...</p>
                </div>
            </div>
        )
    }

    if (!opportunity) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Opportunity Not Found</h1>
                    <p className="text-gray-600 mb-6">The opportunity you're looking for doesn't exist.</p>
                    <Link
                        href="/"
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    >
                        Browse Opportunities
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 md:py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back button */}
                <button
                    onClick={() => router.back()}
                    className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
                >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back
                </button>

                {/* Main card */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 ${domainColors[opportunity.domain]}`}>
                                    {domainLabels[opportunity.domain]}
                                </span>
                                <h1 className="text-3xl md:text-4xl font-bold mb-2">{opportunity.title}</h1>
                                <p className="text-xl text-blue-100">{opportunity.company}</p>
                            </div>
                        </div>

                        {/* Meta info */}
                        <div className="flex flex-wrap gap-6 mt-6 text-blue-100">
                            <span className="flex items-center">
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                {opportunity.location}
                            </span>
                            <span className="flex items-center">
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Posted {new Date(opportunity.createdAt).toLocaleDateString()}
                            </span>
                            {opportunity.creator && (
                                <span className="flex items-center">
                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    Posted by {opportunity.creator.name}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">Description</h2>
                        <div className="prose prose-gray max-w-none">
                            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                                {opportunity.description}
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="mt-8 pt-8 border-t border-gray-200">
                            <div className="flex flex-wrap gap-4">
                                {user?.role === 'STUDENT' && (
                                    <>
                                        <button
                                            onClick={handleBookmark}
                                            disabled={actionLoading === 'bookmark'}
                                            className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all ${isBookmarked
                                                ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                }`}
                                        >
                                            {actionLoading === 'bookmark' ? (
                                                <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin mr-2"></div>
                                            ) : (
                                                <svg
                                                    className="w-5 h-5 mr-2"
                                                    fill={isBookmarked ? 'currentColor' : 'none'}
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                                                </svg>
                                            )}
                                            {isBookmarked ? 'Bookmarked' : 'Bookmark'}
                                        </button>

                                        <button
                                            onClick={handleApply}
                                            disabled={isApplied || actionLoading === 'apply'}
                                            className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all ${isApplied
                                                ? 'bg-green-100 text-green-700 cursor-not-allowed'
                                                : 'bg-blue-600 text-white hover:bg-blue-700'
                                                }`}
                                        >
                                            {actionLoading === 'apply' ? (
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                            ) : isApplied ? (
                                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            ) : (
                                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                            )}
                                            {isApplied ? 'Applied' : 'Apply Now'}
                                        </button>
                                    </>
                                )}

                                <a
                                    href={opportunity.applicationLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center px-6 py-3 rounded-lg font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-all"
                                >
                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                    External Application
                                </a>
                            </div>

                            {!user && (
                                <p className="mt-4 text-gray-600">
                                    <Link href="/auth/login" className="text-blue-600 hover:underline">
                                        Log in
                                    </Link>{' '}
                                    to bookmark or apply to this opportunity.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
