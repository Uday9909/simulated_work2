import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: 'OpportunityHub - Internship & Career Opportunities',
    description: 'Discover and apply to the best internship and career opportunities in Web Development, Machine Learning, and Core CS.',
    keywords: ['internship', 'opportunities', 'career', 'jobs', 'web development', 'machine learning'],
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <div className="min-h-screen flex flex-col">
                    <Navbar />
                    <main className="flex-1 pt-24">
                        {children}
                    </main>
                </div>
            </body>
        </html>
    )
}
