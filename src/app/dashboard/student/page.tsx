'use client'

import { useState, useEffect } from 'react'
import ProtectedRoute from '@/components/ProtectedRoute'
import OpportunityCard from '@/components/OpportunityCard'
import Link from 'next/link'

interface Opportunity {
    id: string
    title: string
    company: string
    description: string
    domain: 'WEB' | 'ML' | 'CORE_CS'
    location: string
    applicationLink: string
    createdAt: string
    creator?: {
        id: string
        name: string
    }
}

interface BookmarkData {
    id: string
    opportunityId: string
    bookmarkedAt: string
    opportunity: Opportunity
}

interface ApplicationData {
    id: string
    opportunityId: string
    appliedAt: string
    opportunity: Opportunity
}

type TabType = 'bookmarks' | 'applications'

export default function StudentDashboard() {
    const [activeTab, setActiveTab] = useState<TabType>('bookmarks')
    const [bookmarks, setBookmarks] = useState<BookmarkData[]>([])
    const [applications, setApplications] = useState<ApplicationData[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [user, setUser] = useState<{ name: string } | null>(null)

    useEffect(() => {
        const storedUser = localStorage.getItem('user')
        if (storedUser) {
            setUser(JSON.parse(storedUser))
        }
    }, [])

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true)
            try {
                const [bookmarksRes, applicationsRes] = await Promise.all([
                    fetch('/api/user/bookmarks'),
                    fetch('/api/user/applications'),
                ])

                const bookmarksData = await bookmarksRes.json()
                const applicationsData = await applicationsRes.json()

                if (bookmarksData.success) {
                    setBookmarks(bookmarksData.data)
                }
                if (applicationsData.success) {
                    setApplications(applicationsData.data)
                }
            } catch (error) {
                console.error('Failed to fetch data:', error)
            } finally {
                setIsLoading(false)
            }
        }

        fetchData()
    }, [])

    const handleRemoveBookmark = async (opportunityId: string) => {
        try {
            const response = await fetch(`/api/opportunities/${opportunityId}/bookmark`, {
                method: 'POST',
            })
            const data = await response.json()
            if (data.success && !data.data.bookmarked) {
                setBookmarks((prev) => prev.filter((b) => b.opportunityId !== opportunityId))
            }
        } catch (error) {
            console.error('Failed to remove bookmark:', error)
        }
    }

    return (
        <ProtectedRoute allowedRoles={['STUDENT']}>
            <div className="min-h-screen bg-gray-50 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">
                                Welcome back{user?.name ? `, ${user.name}` : ''}!
                            </h1>
                            <p className="text-gray-600 mt-1">
                                Manage your bookmarks and track your applications
                            </p>
                        </div>
                        <Link
                            href="/browse"
                            className="inline-flex items-center px-6 py-3 rounded-lg bg-corporate-gradient font-medium text-white shadow-lg shadow-corporate-blue/20 hover:shadow-corporate-blue/40 hover:scale-105 transition-all duration-300"
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                            Browse Opportunities
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex items-center">
                                <div className="p-3 bg-yellow-50 rounded-lg">
                                    <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                                    </svg>
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm text-gray-500 font-medium">Bookmarked</p>
                                    <p className="text-2xl font-bold text-gray-900">{bookmarks.length}</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex items-center">
                                <div className="p-3 bg-corporate-blue/10 rounded-lg">
                                    <svg className="w-6 h-6 text-corporate-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm text-gray-500 font-medium">Applied</p>
                                    <p className="text-2xl font-bold text-gray-900">{applications.length}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="border-b border-gray-200">
                            <div className="flex">
                                <button
                                    onClick={() => setActiveTab('bookmarks')}
                                    className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${activeTab === 'bookmarks'
                                        ? 'text-corporate-blue border-b-2 border-corporate-blue bg-blue-50/50'
                                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                        }`}
                                >
                                    <span className="flex items-center justify-center">
                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                                        </svg>
                                        Bookmarks ({bookmarks.length})
                                    </span>
                                </button>
                                <button
                                    onClick={() => setActiveTab('applications')}
                                    className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${activeTab === 'applications'
                                        ? 'text-corporate-blue border-b-2 border-corporate-blue bg-blue-50/50'
                                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                        }`}
                                >
                                    <span className="flex items-center justify-center">
                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Applications ({applications.length})
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Tab Content */}
                        <div className="p-6">
                            {isLoading ? (
                                <div className="flex justify-center py-12">
                                    <div className="w-10 h-10 border-4 border-corporate-blue border-t-transparent rounded-full animate-spin"></div>
                                </div>
                            ) : activeTab === 'bookmarks' ? (
                                bookmarks.length > 0 ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {bookmarks.map((bookmark) => (
                                            <div key={bookmark.id} className="relative">
                                                <OpportunityCard
                                                    opportunity={bookmark.opportunity}
                                                    showActions
                                                    isBookmarked={true}
                                                    onBookmark={() => handleRemoveBookmark(bookmark.opportunityId)}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12">
                                        <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                                            </svg>
                                        </div>
                                        <h3 className="text-lg font-medium text-gray-900 mb-2">No bookmarks yet</h3>
                                        <p className="text-gray-600 mb-6 max-w-sm mx-auto">Start exploring opportunities and bookmark the ones you like to quicky access them later.</p>
                                        <Link
                                            href="/browse"
                                            className="inline-flex items-center px-6 py-2.5 rounded-lg bg-corporate-gradient font-medium text-white shadow-lg shadow-corporate-blue/20 hover:shadow-corporate-blue/40 hover:scale-105 transition-all duration-300"
                                        >
                                            Browse Opportunities
                                        </Link>
                                    </div>
                                )
                            ) : applications.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {applications.map((application) => (
                                        <div key={application.id} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
                                            {/* Applied Badge at top */}
                                            <div className="bg-green-50 px-4 py-2 border-b border-green-100 flex justify-between items-center">
                                                <span className="text-green-700 text-sm font-medium flex items-center">
                                                    <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    Applied
                                                </span>
                                                <span className="text-gray-500 text-xs">
                                                    {new Date(application.appliedAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                            {/* Card Content */}
                                            <div className="p-5">
                                                <h3 className="text-lg font-bold text-gray-900 mb-1">
                                                    {application.opportunity.title}
                                                </h3>
                                                <p className="text-gray-600 text-sm mb-3 font-medium">
                                                    {application.opportunity.company} • {application.opportunity.location}
                                                </p>
                                                <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                                                    {application.opportunity.description}
                                                </p>
                                                <Link
                                                    href={`/opportunities/${application.opportunity.id}`}
                                                    className="text-corporate-blue hover:text-corporate-navy text-sm font-medium flex items-center group"
                                                >
                                                    View Details
                                                    <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                    </svg>
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-medium text-gray-900 mb-2">No applications yet</h3>
                                    <p className="text-gray-600 mb-6 max-w-sm mx-auto">Start applying to opportunities that match your interests!</p>
                                    <Link
                                        href="/browse"
                                        className="inline-flex items-center px-6 py-2.5 rounded-lg bg-corporate-gradient font-medium text-white shadow-lg shadow-corporate-blue/20 hover:shadow-corporate-blue/40 hover:scale-105 transition-all duration-300"
                                    >
                                        Browse Opportunities
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    )
}
