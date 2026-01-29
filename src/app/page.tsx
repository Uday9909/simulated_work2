import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import LandingPageAnimations from '@/components/LandingAnimations'
import ScrollReactiveBackground from '@/components/ScrollReactiveBackground'

export default function HomePage() {
    return (
        <div className="min-h-screen bg-corporate-dark text-white overflow-x-hidden relative">
            <ScrollReactiveBackground />

            {/* Hero Section */}
            <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
                {/* Professional Grid Background */}
                <div className="absolute inset-0 grid-background opacity-20"></div>

                {/* Central Interactive Connection Hub */}
                <LandingPageAnimations />

                {/* Content */}
                <div className="max-w-5xl mx-auto px-6 relative z-10 text-center pointer-events-none">
                    <div className="pointer-events-auto">
                        {/* Professional Badge */}
                        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full corporate-badge mb-8 animate-fade-in">
                            <span className="w-2 h-2 rounded-full bg-corporate-accent"></span>
                            <span className="text-xs font-body font-medium text-gray-300 uppercase tracking-wider">Professional Platform • Free for Students</span>
                        </div>

                        {/* Main Headline */}
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold mb-6 animate-fade-in-up leading-tight">
                            Connecting Students with<br />
                            <span className="corporate-text-gradient">Tech Opportunities</span>
                        </h1>

                        {/* Description */}
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12 font-body leading-relaxed animate-fade-in-up delay-200">
                            Access 500+ internships and career opportunities across Web Development, Machine Learning, and Core Computer Science. Your professional journey starts here.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-400">
                            <Link
                                href="/browse"
                                className="group px-8 py-4 rounded-lg bg-corporate-gradient font-semibold text-base transition-all duration-300 hover:shadow-lg hover:shadow-corporate-blue/40 hover:scale-105 text-white"
                            >
                                <span className="flex items-center gap-2">
                                    Explore Opportunities
                                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </span>
                            </Link>
                            <Link
                                href="/auth/signup"
                                className="px-8 py-4 rounded-lg border-2 border-corporate-blue/40 corporate-glass font-semibold text-base transition-all duration-300 hover:border-corporate-blue hover:bg-corporate-blue/10 text-white"
                            >
                                Get Started
                            </Link>
                        </div>

                        {/* Trust Indicators */}
                        <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400 font-body">
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-corporate-accent" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                <span>Verified Opportunities</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-corporate-accent" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                                </svg>
                                <span>10,000+ Students</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-corporate-accent" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                <span>Top Companies</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section id="stats" className="py-24 bg-gradient-to-b from-transparent to-corporate-dark/50 relative">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Stat 1 */}
                        <div className="corporate-card p-10 rounded-2xl transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-corporate-blue/20 group">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-xl bg-corporate-gradient flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div className="text-5xl font-heading font-bold corporate-text-gradient">500+</div>
                            </div>
                            <p className="text-lg font-semibold text-white mb-2">Active Opportunities</p>
                            <p className="text-sm text-gray-400 font-body">Updated daily from top tech companies</p>
                        </div>

                        {/* Stat 2 */}
                        <div className="corporate-card p-10 rounded-2xl transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-corporate-blue/20 group">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-xl bg-corporate-gradient flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10a2 2 0 002-2M7 7h10a2 2 0 002 2m0 0v10a2 2 0 012 2M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div className="text-5xl font-heading font-bold corporate-text-gradient">3</div>
                            </div>
                            <p className="text-lg font-semibold text-white mb-2">Tech Domains</p>
                            <p className="text-sm text-gray-400 font-body">Web Dev, ML, and Core CS specializations</p>
                        </div>

                        {/* Stat 3 */}
                        <div className="corporate-card p-10 rounded-2xl transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-corporate-blue/20 group">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-xl bg-corporate-gradient flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div className="text-5xl font-heading font-bold corporate-text-gradient">100%</div>
                            </div>
                            <p className="text-lg font-semibold text-white mb-2">Free Platform</p>
                            <p className="text-sm text-gray-400 font-body">No fees, no subscriptions, forever free</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Domains Section */}
            <section id="domains" className="py-32 relative">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20">
                        <span className="text-sm font-body corporate-text-gradient uppercase tracking-wider mb-4 block font-semibold">OPPORTUNITY DOMAINS</span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
                            Explore Tech <span className="corporate-text-gradient">Career Paths</span>
                        </h2>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto font-body leading-relaxed">
                            Choose from three specialized domains to find opportunities that match your skills and career goals.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Web Development */}
                        <div className="corporate-card p-8 rounded-2xl transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-corporate-blue/20 group">
                            <div className="w-16 h-16 rounded-xl bg-corporate-gradient/10 border-2 border-corporate-blue/30 flex items-center justify-center mb-6 group-hover:border-corporate-blue transition-colors">
                                <svg className="w-8 h-8 text-corporate-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4h4.643M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-heading font-bold mb-3 text-white">Web Development</h3>
                            <p className="text-gray-400 font-body leading-relaxed mb-6">
                                Frontend, Backend, and Full Stack roles. Build modern web applications with industry-standard frameworks and technologies.
                            </p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                <span className="px-3 py-1.5 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-xs font-medium text-corporate-accent">React</span>
                                <span className="px-3 py-1.5 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-xs font-medium text-corporate-accent">Node.js</span>
                                <span className="px-3 py-1.5 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-xs font-medium text-corporate-accent">Next.js</span>
                                <span className="px-3 py-1.5 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-xs font-medium text-corporate-accent">TypeScript</span>
                            </div>
                            <div className="text-sm text-gray-400 font-body">
                                <span className="font-semibold text-corporate-accent">200+</span> opportunities available
                            </div>
                        </div>

                        {/* Machine Learning */}
                        <div className="corporate-card p-8 rounded-2xl transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-corporate-blue/20 group">
                            <div className="w-16 h-16 rounded-xl bg-corporate-gradient/10 border-2 border-corporate-blue/30 flex items-center justify-center mb-6 group-hover:border-corporate-blue transition-colors">
                                <svg className="w-8 h-8 text-corporate-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-heading font-bold mb-3 text-white">Machine Learning</h3>
                            <p className="text-gray-400 font-body leading-relaxed mb-6">
                                AI/ML, Data Science, NLP, and Computer Vision positions. Work on cutting-edge AI systems and intelligent applications.
                            </p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                <span className="px-3 py-1.5 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-xs font-medium text-corporate-accent">Python</span>
                                <span className="px-3 py-1.5 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-xs font-medium text-corporate-accent">TensorFlow</span>
                                <span className="px-3 py-1.5 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-xs font-medium text-corporate-accent">PyTorch</span>
                                <span className="px-3 py-1.5 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-xs font-medium text-corporate-accent">Scikit-learn</span>
                            </div>
                            <div className="text-sm text-gray-400 font-body">
                                <span className="font-semibold text-corporate-accent">180+</span> opportunities available
                            </div>
                        </div>

                        {/* Core CS */}
                        <div className="corporate-card p-8 rounded-2xl transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-corporate-blue/20 group">
                            <div className="w-16 h-16 rounded-xl bg-corporate-gradient/10 border-2 border-corporate-blue/30 flex items-center justify-center mb-6 group-hover:border-corporate-blue transition-colors">
                                <svg className="w-8 h-8 text-corporate-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-heading font-bold mb-3 text-white">Core Computer Science</h3>
                            <p className="text-gray-400 font-body leading-relaxed mb-6">
                                Systems Programming, Security, Distributed Systems, and Infrastructure. Build the foundation of technology.
                            </p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                <span className="px-3 py-1.5 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-xs font-medium text-corporate-accent">C++</span>
                                <span className="px-3 py-1.5 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-xs font-medium text-corporate-accent">Rust</span>
                                <span className="px-3 py-1.5 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-xs font-medium text-corporate-accent">Go</span>
                                <span className="px-3 py-1.5 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-xs font-medium text-corporate-accent">Java</span>
                            </div>
                            <div className="text-sm text-gray-400 font-body">
                                <span className="font-semibold text-corporate-accent">120+</span> opportunities available
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section id="how-it-works" className="py-32 relative bg-corporate-dark/30">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-20">
                        <span className="text-sm font-body corporate-text-gradient uppercase tracking-wider mb-4 block font-semibold">HOW IT WORKS</span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
                            Simple, Professional <span className="corporate-text-gradient">Process</span>
                        </h2>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto font-body leading-relaxed">
                            Three streamlined steps to discover and apply for your next tech opportunity.
                        </p>
                    </div>

                    <div className="space-y-12">
                        {/* Step 1 */}
                        <div className="corporate-card rounded-2xl p-10 transition-all duration-300 hover:shadow-xl hover:shadow-corporate-blue/20">
                            <div className="flex flex-col md:flex-row items-center gap-8">
                                <div className="w-full md:w-1/5">
                                    <div className="aspect-square corporate-glass rounded-2xl flex items-center justify-center border-2 border-corporate-blue/30">
                                        <div className="text-center">
                                            <div className="text-6xl font-heading font-bold corporate-text-gradient mb-2">01</div>
                                            <div className="text-sm text-gray-400 font-body uppercase tracking-wider">Step</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-3xl font-heading font-bold mb-4 text-white">Create Professional Profile</h3>
                                    <p className="text-gray-300 font-body leading-relaxed mb-6 text-lg">
                                        Register with your academic email. Set up your profile with skills, education, and career preferences. Get personalized opportunity recommendations.
                                    </p>
                                    <div className="flex flex-wrap gap-3">
                                        <span className="px-4 py-2 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-sm font-medium text-corporate-accent">Quick Setup</span>
                                        <span className="px-4 py-2 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-sm font-medium text-corporate-accent">Verified Students</span>
                                        <span className="px-4 py-2 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-sm font-medium text-corporate-accent">No Cost</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="corporate-card rounded-2xl p-10 transition-all duration-300 hover:shadow-xl hover:shadow-corporate-blue/20">
                            <div className="flex flex-col md:flex-row-reverse items-center gap-8">
                                <div className="w-full md:w-1/5">
                                    <div className="aspect-square corporate-glass rounded-2xl flex items-center justify-center border-2 border-corporate-blue/30">
                                        <div className="text-center">
                                            <div className="text-6xl font-heading font-bold corporate-text-gradient mb-2">02</div>
                                            <div className="text-sm text-gray-400 font-body uppercase tracking-wider">Step</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-3xl font-heading font-bold mb-4 text-white">Browse & Filter Opportunities</h3>
                                    <p className="text-gray-300 font-body leading-relaxed mb-6 text-lg">
                                        Search across 500+ verified opportunities. Filter by domain, company, location, and requirements. Bookmark favorites to your personal collection.
                                    </p>
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-6 h-6 rounded-full bg-corporate-gradient flex items-center justify-center flex-shrink-0">
                                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <span className="text-base text-gray-300 font-body">Advanced filtering by domain and requirements</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-6 h-6 rounded-full bg-corporate-gradient flex items-center justify-center flex-shrink-0">
                                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <span className="text-base text-gray-300 font-body">Save opportunities for later review</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-6 h-6 rounded-full bg-corporate-gradient flex items-center justify-center flex-shrink-0">
                                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <span className="text-base text-gray-300 font-body">Company insights and requirements</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="corporate-card rounded-2xl p-10 transition-all duration-300 hover:shadow-xl hover:shadow-corporate-blue/20">
                            <div className="flex flex-col md:flex-row items-center gap-8">
                                <div className="w-full md:w-1/5">
                                    <div className="aspect-square corporate-glass rounded-2xl flex items-center justify-center border-2 border-corporate-blue/30">
                                        <div className="text-center">
                                            <div className="text-6xl font-heading font-bold corporate-text-gradient mb-2">03</div>
                                            <div className="text-sm text-gray-400 font-body uppercase tracking-wider">Step</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-3xl font-heading font-bold mb-4 text-white">Apply & Track Progress</h3>
                                    <p className="text-gray-300 font-body leading-relaxed mb-6 text-lg">
                                        Submit applications directly through the platform. Track all your applications in one unified dashboard. Get status updates and manage your opportunities efficiently.
                                    </p>
                                    <div className="flex flex-wrap gap-3">
                                        <span className="px-4 py-2 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-sm font-medium text-corporate-accent">One-Click Apply</span>
                                        <span className="px-4 py-2 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-sm font-medium text-corporate-accent">Status Tracking</span>
                                        <span className="px-4 py-2 rounded-lg bg-corporate-blue/10 border border-corporate-blue/30 text-sm font-medium text-corporate-accent">Dashboard</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section id="cta" className="py-32 relative">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="corporate-card rounded-2xl p-12 md:p-16 relative overflow-hidden border-2 border-corporate-blue/30">
                        {/* Decorative elements */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-corporate-gradient opacity-5 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-corporate-gradient opacity-5 rounded-full blur-3xl"></div>

                        <div className="relative text-center">
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
                                Start Your Tech Career <span className="corporate-text-gradient">Today</span>
                            </h2>
                            <p className="text-xl text-gray-300 mb-10 font-body leading-relaxed max-w-3xl mx-auto">
                                Join thousands of students who have launched their careers through OpportunityHub. Access verified opportunities from top tech companies.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                                <Link
                                    href="/auth/signup"
                                    className="group px-10 py-5 rounded-lg bg-corporate-gradient font-bold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-corporate-blue/40 hover:scale-105"
                                >
                                    <span className="flex items-center gap-2">
                                        Get Started - Free
                                        <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </span>
                                </Link>
                                <Link
                                    href="/browse"
                                    className="px-10 py-5 rounded-lg border-2 border-corporate-blue/40 corporate-glass font-bold text-lg transition-all duration-300 hover:border-corporate-blue hover:bg-corporate-blue/10"
                                >
                                    View All Opportunities
                                </Link>
                            </div>
                            <div className="flex items-center justify-center gap-6 text-sm text-gray-400 font-body">
                                <span className="flex items-center gap-2">
                                    <svg className="w-5 h-5 text-corporate-accent" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    No Credit Card
                                </span>
                                <span className="flex items-center gap-2">
                                    <svg className="w-5 h-5 text-corporate-accent" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    Forever Free
                                </span>
                                <span className="flex items-center gap-2">
                                    <svg className="w-5 h-5 text-corporate-accent" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    Students Only
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-16 border-t border-corporate-blue/20 bg-corporate-dark/50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        {/* Brand Column */}
                        <div className="md:col-span-2">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-10 h-10 rounded-lg bg-corporate-gradient flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-heading font-bold">OpportunityHub</h3>
                            </div>
                            <p className="text-gray-400 font-body leading-relaxed mb-6 max-w-md">
                                Professional platform connecting students with verified tech opportunities. Empowering the next generation of tech professionals.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-lg font-heading font-bold mb-4 text-white">Platform</h4>
                            <ul className="space-y-3 font-body">
                                <li><a href="#domains" className="text-gray-400 hover:text-corporate-accent transition-colors">Domains</a></li>
                                <li><a href="#how-it-works" className="text-gray-400 hover:text-corporate-accent transition-colors">How It Works</a></li>
                                <li><a href="#stats" className="text-gray-400 hover:text-corporate-accent transition-colors">About Us</a></li>
                            </ul>
                        </div>

                        {/* Support */}
                        <div>
                            <h4 className="text-lg font-heading font-bold mb-4 text-white">Support</h4>
                            <ul className="space-y-3 font-body">
                                <li><a href="#" className="text-gray-400 hover:text-corporate-accent transition-colors">Help Center</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-corporate-accent transition-colors">Contact Us</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="pt-8 border-t border-corporate-blue/20 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400 font-body">
                        <p>© 2026 OpportunityHub. Empowering students to build successful tech careers.</p>
                        <div className="flex items-center gap-2">
                            <span className="text-corporate-accent">●</span>
                            <span>Made with dedication for students</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}
