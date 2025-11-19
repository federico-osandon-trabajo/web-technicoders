'use client'
import { useRef, useState, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MarqueeBg from './MarqueeBg'
import Marquee from './Marquee'

import gsapIcon from '@/assets/technologyIcons/gsap.svg'
import nextIcon from '@/assets/technologyIcons/next.svg'
import openGLIcon from '@/assets/technologyIcons/opengl.svg'
import reactIcon from '@/assets/technologyIcons/react.svg'
import tailwindIcon from '@/assets/technologyIcons/tailwind.svg'
import threeIcon from '@/assets/technologyIcons/three.svg'
import typescriptIcon from '@/assets/technologyIcons/typescript.svg'

const ICONS = [gsapIcon, nextIcon, openGLIcon, reactIcon, tailwindIcon, threeIcon, typescriptIcon]
const TECH_NAMES = ['GSAP', 'Next.js', 'OpenGL', 'React', 'Tailwind', 'Three.js', 'TypeScript']

const elements = [...ICONS, ...ICONS]

export const TecnologiasSection = () => {
    const sectionRef = useRef(null)
    const row1Ref = useRef(null)
    const row2Ref = useRef(null)
    const row3Ref = useRef(null)
    const row4Ref = useRef(null)
    const row5Ref = useRef(null)
    const row6Ref = useRef(null)

    const [currentTech, setCurrentTech] = useState(0)

    gsap.registerPlugin(ScrollTrigger)

    // Rotating technology names
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTech((prev) => (prev + 1) % TECH_NAMES.length)
        }, 2000)
        return () => clearInterval(interval)
    }, [])

    // Staggered scroll animation
    useGSAP(() => {
        const rows = [row1Ref.current, row2Ref.current, row3Ref.current, row4Ref.current, row5Ref.current, row6Ref.current]

        gsap.fromTo(
            rows,
            {
                opacity: 0,
                x: (index) => (index % 2 === 0 ? -100 : 100),
            },
            {
                opacity: 1,
                x: 0,
                stagger: 0.15,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top center',
                    end: 'center center',
                    toggleActions: 'play none none reverse',
                },
            }
        )
    }, [])

    return (
        <section
            ref={sectionRef}
            className="relative flex justify-center items-center w-full h-screen bg-[#0E1629] z-10"
        >
            <div className="flex flex-col justify-center items-center w-1/2 h-full">
                <div ref={row1Ref} className="w-full opacity-0">
                    <Marquee ELEMENTS={elements} duration={18} />
                </div>
                <div ref={row2Ref} className="w-full opacity-0">
                    <Marquee ELEMENTS={elements} duration={25} />
                </div>
                <div ref={row3Ref} className="w-full opacity-0">
                    <Marquee ELEMENTS={elements} duration={22} />
                </div>
            </div>
            <div className="flex flex-col justify-center items-center w-1/2 h-full">
                <div ref={row4Ref} className="w-full opacity-0">
                    <MarqueeBg ELEMENTS={elements} duration={20} />
                </div>
                <div ref={row5Ref} className="w-full opacity-0">
                    <MarqueeBg ELEMENTS={elements} duration={16} />
                </div>
                <div ref={row6Ref} className="w-full opacity-0">
                    <MarqueeBg ELEMENTS={elements} duration={28} />
                </div>
            </div>
            <div className="absolute w-[300px] h-[300px]">
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white border-solid rounded-full w-[300px] h-[300px] z-10 bg-gradient-to-r from-teal-400 to-cyan-400"
                >
                </div>

                <div
                    className="absolute inset-0 border-2 border-white rounded-full animate-ping-short opacity-70"
                    style={{ animationDelay: '0s' }}
                >
                </div>

                <div
                    className="absolute inset-0 border-2 border-white rounded-full animate-ping-short opacity-50"
                    style={{ animationDelay: '1s' }}
                >
                </div>
            </div>
            <div className="absolute flex justify-center items-center z-20">
                <h2
                    key={currentTech}
                    className="text-4xl font-extrabold uppercase animate-fade-in"
                >
                    {TECH_NAMES[currentTech]}
                </h2>
            </div>
        </section>
    )
}
