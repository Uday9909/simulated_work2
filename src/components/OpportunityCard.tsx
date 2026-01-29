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

interface OpportunityCardProps {
    opportunity: Opportunity
    showActions?: boolean
    isBookmarked?: boolean
    isApplied?: boolean
    onBookmark?: () => void
    onApply?: () => void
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

export default function OpportunityCard({
    opportunity,
    showActions = false,
    isBookmarked = false,
    isApplied = false,
    onBookmark,
    onApply,
}: OpportunityCardProps) {
    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden group">
            <div className="p-6">
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                        <Link href={`/opportunities/${opportunity.id}`}>
                            <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                                {opportunity.title}
                            </h3>
                        </Link>
                        <p className="text-gray-600 mt-1 flex items-center">
                            <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                            {opportunity.company}
                        </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${domainColors[opportunity.domain]}`}>
                        {domainLabels[opportunity.domain]}
                    </span>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                    {opportunity.description}
                </p>

                {/* Meta info */}
                <div className="flex items-center text-sm text-gray-500 space-x-4 mb-4">
                    <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {opportunity.location}
                    </span>
                    <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {new Date(opportunity.createdAt).toLocaleDateString()}
                    </span>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <Link
                        href={`/opportunities/${opportunity.id}`}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center"
                    >
                        View Details
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>

                    {showActions && (
                        <div className="flex space-x-2">
                            {onBookmark && (
                                <button
                                    onClick={onBookmark}
                                    className={`p-2 rounded-lg transition-colors ${isBookmarked
                                        ? 'bg-yellow-100 text-yellow-600'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                    title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill={isBookmarked ? 'currentColor' : 'none'}
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                                    </svg>
                                </button>
                            )}
                            {onApply && (
                                <button
                                    onClick={onApply}
                                    disabled={isApplied}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isApplied
                                        ? 'bg-green-100 text-green-600 cursor-not-allowed'
                                        : 'bg-blue-600 text-white hover:bg-blue-700'
                                        }`}
                                >
                                    {isApplied ? 'Applied ✓' : 'Apply'}
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
