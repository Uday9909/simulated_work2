'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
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
}

const domainColors: Record<string, string> = {
    WEB: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    ML: 'bg-purple-100 text-purple-800 border-purple-200',
    CORE_CS: 'bg-amber-100 text-amber-800 border-amber-200',
}

const domainLabels: Record<string, string> = {
    WEB: 'Web Development',
    ML: 'Machine Learning',
    CORE_CS: 'Core CS',
}

type DomainFilter = 'ALL' | 'WEB' | 'ML' | 'CORE_CS'

export default function BrowseOpportunities() {
    const router = useRouter()
    const [opportunities, setOpportunities] = useState<Opportunity[]>([])
    const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set())
    const [appliedIds, setAppliedIds] = useState<Set<string>>(new Set())
    const [isLoading, setIsLoading] = useState(true)
    const [filter, setFilter] = useState<DomainFilter>('ALL')
    const [actionLoading, setActionLoading] = useState<string | null>(null)

    useEffect(() => {
        // Check if user is logged in
        const user = localStorage.getItem('user')
        if (!user) {
            router.push('/auth/login')
            return
        }

        const fetchData = async () => {
            setIsLoading(true)
            try {
                // Fetch opportunities
                const oppsRes = await fetch('/api/opportunities')
                const oppsData = await oppsRes.json()
                if (oppsData.success) {
                    setOpportunities(oppsData.data)
                }

                // Fetch user's bookmarks
                const bookmarksRes = await fetch('/api/user/bookmarks')
                const bookmarksData = await bookmarksRes.json()
                if (bookmarksData.success) {
                    const ids = new Set(bookmarksData.data.map((b: { opportunityId: string }) => b.opportunityId))
                    setBookmarkedIds(ids as Set<string>)
                }

                // Fetch user's applications
                const appsRes = await fetch('/api/user/applications')
                const appsData = await appsRes.json()
                if (appsData.success) {
                    const ids = new Set(appsData.data.map((a: { opportunityId: string }) => a.opportunityId))
                    setAppliedIds(ids as Set<string>)
                }
            } catch (error) {
                console.error('Failed to fetch data:', error)
            } finally {
                setIsLoading(false)
            }
        }

        fetchData()
    }, [router])

    const handleBookmark = async (opportunityId: string) => {
        setActionLoading(opportunityId)
        try {
            const response = await fetch(`/api/opportunities/${opportunityId}/bookmark`, {
                method: 'POST',
            })
            const data = await response.json()
            if (data.success) {
                setBookmarkedIds(prev => {
                    const newSet = new Set(prev)
                    if (data.data.bookmarked) {
                        newSet.add(opportunityId)
                    } else {
                        newSet.delete(opportunityId)
                    }
                    return newSet
                })
            }
        } catch (error) {
            console.error('Bookmark failed:', error)
        } finally {
            setActionLoading(null)
        }
    }

    const handleApply = async (opportunityId: string) => {
        setActionLoading(opportunityId)
        try {
            const response = await fetch(`/api/opportunities/${opportunityId}/apply`, {
                method: 'POST',
            })
            const data = await response.json()
            if (data.success) {
                setAppliedIds(prev => new Set(prev).add(opportunityId))
            }
        } catch (error) {
            console.error('Apply failed:', error)
        } finally {
            setActionLoading(null)
        }
    }

    const filteredOpportunities = filter === 'ALL'
        ? opportunities
        : opportunities.filter(o => o.domain === filter)

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="flex flex-col items-center space-y-4">
                    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-600">Loading opportunities...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Browse Opportunities</h1>
                            <p className="text-gray-600 mt-1">
                                Find and bookmark opportunities you're interested in
                            </p>
                        </div>
                        <Link
                            href="/dashboard/student"
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center"
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            My Dashboard
                        </Link>
                    </div>
                </div>

                {/* Filter buttons */}
                <div className="mb-6 flex flex-wrap gap-2">
                    {(['ALL', 'WEB', 'ML', 'CORE_CS'] as DomainFilter[]).map((domain) => (
                        <button
                            key={domain}
                            onClick={() => setFilter(domain)}
                            className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === domain
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-300'
                                }`}
                        >
                            {domain === 'ALL' ? 'All Domains' : domainLabels[domain]}
                        </button>
                    ))}
                </div>

                {/* Stats */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 mb-6">
                    <p className="text-gray-600">
                        Showing <span className="font-semibold text-gray-900">{filteredOpportunities.length}</span> opportunities
                        {filter !== 'ALL' && <span> in {domainLabels[filter]}</span>}
                    </p>
                </div>

                {/* Opportunities Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredOpportunities.map((opp) => {
                        const isBookmarked = bookmarkedIds.has(opp.id)
                        const isApplied = appliedIds.has(opp.id)
                        const isActionLoading = actionLoading === opp.id

                        return (
                            <div
                                key={opp.id}
                                className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
                            >
                                <div className="p-5">
                                    {/* Domain badge */}
                                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium mb-3 ${domainColors[opp.domain]}`}>
                                        {domainLabels[opp.domain] || opp.domain}
                                    </span>

                                    {/* Title */}
                                    <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
                                        {opp.title}
                                    </h3>

                                    {/* Company & Location */}
                                    <p className="text-gray-600 text-sm mb-2">
                                        {opp.company} • {opp.location}
                                    </p>

                                    {/* Description */}
                                    <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                                        {opp.description}
                                    </p>

                                    {/* Actions */}
                                    <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                                        <button
                                            onClick={() => handleBookmark(opp.id)}
                                            disabled={isActionLoading}
                                            className={`flex-1 flex items-center justify-center px-3 py-2 rounded-lg text-sm font-medium transition-all ${isBookmarked
                                                    ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                }`}
                                        >
                                            <svg
                                                className="w-4 h-4 mr-1.5"
                                                fill={isBookmarked ? 'currentColor' : 'none'}
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                                            </svg>
                                            {isBookmarked ? 'Saved' : 'Save'}
                                        </button>

                                        <button
                                            onClick={() => handleApply(opp.id)}
                                            disabled={isApplied || isActionLoading}
                                            className={`flex-1 flex items-center justify-center px-3 py-2 rounded-lg text-sm font-medium transition-all ${isApplied
                                                    ? 'bg-green-100 text-green-700 cursor-not-allowed'
                                                    : 'bg-blue-600 text-white hover:bg-blue-700'
                                                }`}
                                        >
                                            {isApplied ? (
                                                <>
                                                    <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    Applied
                                                </>
                                            ) : (
                                                <>
                                                    <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                                    </svg>
                                                    Apply
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    {/* View Details Link */}
                                    <Link
                                        href={`/opportunities/${opp.id}`}
                                        className="block text-center text-blue-600 hover:text-blue-700 text-sm font-medium mt-3"
                                    >
                                        View Details →
                                    </Link>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {filteredOpportunities.length === 0 && (
                    <div className="text-center py-12">
                        <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No opportunities found</h3>
                        <p className="text-gray-600">Try changing the filter or check back later.</p>
                    </div>
                )}
            </div>
        </div>
    )
}
