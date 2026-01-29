'use client'

import { useEffect, useRef } from 'react'

export default function LandingPageAnimations() {
    const hubRef = useRef<HTMLDivElement>(null)
    const hubContainerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const hub = hubRef.current
        const hubContainer = hubContainerRef.current
        if (!hub || !hubContainer) return

        let mouseX = window.innerWidth / 2
        let mouseY = window.innerHeight / 2
        let hubX = 0
        let hubY = 0
        let scrollProgress = 0
        let animationFrameId: number

        const handleMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX
            mouseY = e.clientY
        }

        const handleScroll = () => {
            requestAnimationFrame(() => {
                const bodyHeight = document.body.scrollHeight - window.innerHeight
                scrollProgress = bodyHeight > 0 ? Math.min(window.scrollY / bodyHeight, 1) : 0
            })
        }

        const handleClick = () => {
            hub.classList.add('active')
            setTimeout(() => hub.classList.remove('active'), 800)
        }

        window.addEventListener('mousemove', handleMouseMove)
        window.addEventListener('scroll', handleScroll)
        hubContainer.addEventListener('click', handleClick)

        const animateHub = () => {
            const centerX = window.innerWidth / 2
            const centerY = window.innerHeight / 2
            const targetX = (mouseX - centerX) * 0.02
            const targetY = (mouseY - centerY) * 0.02

            const ease = 0.08
            hubX += (targetX - hubX) * ease
            hubY += (targetY - hubY) * ease

            const scale = 1 - (scrollProgress * 0.2)
            const opacity = Math.max(0.3, 1 - (scrollProgress * 0.7))

            hub.style.transform = `translate(${hubX}px, ${hubY}px) scale(${scale})`
            hub.style.opacity = String(opacity)

            animationFrameId = requestAnimationFrame(animateHub)
        }

        animateHub()

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            window.removeEventListener('scroll', handleScroll)
            hubContainer.removeEventListener('click', handleClick)
            cancelAnimationFrame(animationFrameId)
        }
    }, [])

    return (
        <div ref={hubContainerRef} id="central-hub-container" className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <div ref={hubRef} id="central-hub" className="central-hub">
                {/* Connection nodes */}
                <div className="hub-core"></div>
                <div className="connection-ring ring-1"></div>
                <div className="connection-ring ring-2"></div>
                <div className="connection-ring ring-3"></div>

                {/* Data points */}
                <div className="data-points">
                    <div className="data-point point-1"></div>
                    <div className="data-point point-2"></div>
                    <div className="data-point point-3"></div>
                    <div className="data-point point-4"></div>
                    <div className="data-point point-5"></div>
                    <div className="data-point point-6"></div>
                </div>

                {/* Connecting lines */}
                <svg className="connection-lines" viewBox="0 0 400 400">
                    <line className="line" x1="200" y1="200" x2="320" y2="120" />
                    <line className="line" x1="200" y1="200" x2="320" y2="280" />
                    <line className="line" x1="200" y1="200" x2="80" y2="120" />
                    <line className="line" x1="200" y1="200" x2="80" y2="280" />
                </svg>
            </div>
        </div>
    )
}
