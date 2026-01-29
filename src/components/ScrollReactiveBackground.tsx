'use client'

import { useEffect, useRef } from 'react'

export default function ScrollReactiveBackground() {
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const container = containerRef.current
        if (!container) return

        let mouseX = window.innerWidth / 2
        let mouseY = window.innerHeight / 2
        let scrollY = 0

        const handleMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX
            mouseY = e.clientY
            requestAnimationFrame(updateParallax)
        }

        const handleScroll = () => {
            scrollY = window.scrollY
            requestAnimationFrame(updateParallax)
        }

        const updateParallax = () => {
            const elements = container.getElementsByClassName('parallax-element')
            const centerX = window.innerWidth / 2
            const centerY = window.innerHeight / 2

            // Calculate mouse offset from center (-1 to 1)
            const offsetX = (mouseX - centerX) / centerX
            const offsetY = (mouseY - centerY) / centerY

            for (let i = 0; i < elements.length; i++) {
                const el = elements[i] as HTMLElement
                const speed = parseFloat(el.dataset.speed || '0.05')
                const rotateSpeed = parseFloat(el.dataset.rotateSpeed || '0.1')
                const initialTop = parseFloat(el.dataset.initialTop || '0')

                // Parallax movement based on mouse
                const moveX = offsetX * 50 * speed
                const moveY = offsetY * 50 * speed

                // Rotation based on scroll
                const rotation = scrollY * rotateSpeed

                el.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${rotation}deg)`
            }
        }

        window.addEventListener('mousemove', handleMouseMove)
        window.addEventListener('scroll', handleScroll)

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    return (
        <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {/* Element 1: Floating Cube (Stats Section) */}
            <div
                className="parallax-element absolute left-[10%] top-[30%] w-32 h-32 opacity-20"
                data-speed="0.05"
                data-rotate-speed="0.1"
                data-initial-top="30"
            >
                <div className="w-full h-full border-2 border-corporate-accent/50 rotate-45 animate-float-3d"></div>
                <div className="absolute inset-0 border-2 border-corporate-blue/30 rotate-12"></div>
            </div>

            {/* Element 2: 3D Pyramid Wireframe (Domains Section - Left) */}
            <div
                className="parallax-element absolute left-[5%] top-[55%] w-40 h-40 opacity-10 perspective-1000"
                data-speed="0.08"
                data-rotate-speed="0.2"
                data-initial-top="55"
            >
                <div className="w-full h-full relative preserve-3d animate-rotate-3d">
                    <div className="absolute inset-0 border border-corporate-teal/50" style={{ transform: 'rotateY(0deg) translateZ(50px)' }}></div>
                    <div className="absolute inset-0 border border-corporate-teal/50" style={{ transform: 'rotateY(90deg) translateZ(50px)' }}></div>
                    <div className="absolute inset-0 border border-corporate-teal/50" style={{ transform: 'rotateY(180deg) translateZ(50px)' }}></div>
                    <div className="absolute inset-0 border border-corporate-teal/50" style={{ transform: 'rotateY(270deg) translateZ(50px)' }}></div>
                </div>
            </div>

            {/* Element 3: Floating Rings (Domains Section - Right) */}
            <div
                className="parallax-element absolute right-[5%] top-[60%] w-48 h-48 opacity-15"
                data-speed="0.06"
                data-rotate-speed="-0.15"
                data-initial-top="60"
            >
                <div className="absolute inset-0 border border-corporate-blue/40 rounded-full animate-spin-slow"></div>
                <div className="absolute inset-4 border border-corporate-accent/30 rounded-full animate-reverse-spin-slow"></div>
                <div className="absolute inset-8 border border-white/10 rounded-full"></div>
            </div>

            {/* Element 4: Hexagon Network (How It Works - Left) */}
            <div
                className="parallax-element absolute left-[15%] top-[80%] w-36 h-36 opacity-10"
                data-speed="0.04"
                data-rotate-speed="0.05"
                data-initial-top="80"
            >
                <svg viewBox="0 0 100 100" className="w-full h-full stroke-corporate-blue fill-none stroke-[0.5]">
                    <path d="M50 0 L93.3 25 L93.3 75 L50 100 L6.7 75 L6.7 25 Z" />
                    <line x1="50" y1="50" x2="50" y2="0" />
                    <line x1="50" y1="50" x2="93.3" y2="75" />
                    <line x1="50" y1="50" x2="6.7" y2="75" />
                </svg>
            </div>

            {/* Element 5: Icosahedron-like (CTA Section - Right) */}
            <div
                className="parallax-element absolute right-[10%] top-[90%] w-40 h-40 opacity-20 perspective-1000"
                data-speed="0.09"
                data-rotate-speed="-0.1"
                data-initial-top="90"
            >
                <div className="w-full h-full relative preserve-3d animate-rotate-3d-reverse">
                    <div className="absolute w-20 h-20 left-10 top-10 border border-corporate-accent/40 rounded-full" style={{ transform: 'translateZ(40px)' }}></div>
                    <div className="absolute w-20 h-20 left-10 top-10 border border-corporate-accent/40 rounded-full" style={{ transform: 'rotateY(90deg) translateZ(40px)' }}></div>
                    <div className="absolute w-20 h-20 left-10 top-10 border border-corporate-accent/40 rounded-full" style={{ transform: 'rotateX(90deg) translateZ(40px)' }}></div>
                </div>
            </div>
        </div>
    )
}
