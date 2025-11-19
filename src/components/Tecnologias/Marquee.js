'use client'

import { useMemo, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import Image from 'next/image'
import { twJoin, twMerge } from 'tailwind-merge'


const Marquee = ({ ELEMENTS = [], isReversed = false, className, duration = 20 }) => {
    const movingContainer = useRef(null)
    const timeline = useRef()

    useGSAP(() => {
        const setupInfiniteMarqueeTimeline = () => {
            gsap.set(movingContainer.current, {
                xPercent: isReversed ? -50 : 0,
            })
            timeline.current = gsap
                .timeline({
                    defaults: { ease: 'none', repeat: -1 },
                })
                .to(movingContainer.current, {
                    xPercent: isReversed ? 0 : -50,
                    duration: duration,
                })
                .set(movingContainer.current, { xPercent: 0 })
        }

        setupInfiniteMarqueeTimeline()
    },
        { dependencies: [isReversed, duration] },
    )

    let timelineTimeScaleTween = useRef()

    const onPointerEnter = () => {
        if (!timeline.current) return
        timelineTimeScaleTween.current?.kill()
        timelineTimeScaleTween.current = gsap.to(timeline.current, { timeScale: 0.25, duration: 0.4 })
    }

    const onPointerLeave = () => {
        if (!timeline.current) return
        timelineTimeScaleTween.current?.kill()
        timelineTimeScaleTween.current = gsap.to(timeline.current, { timeScale: 1, duration: 0.2 })
    }

    const list = useMemo(() => (
        <div className="flex w-fit items-center gap-10">
            {ELEMENTS.map((src, index) => {
                const isLast = index === ELEMENTS.length - 1
                return (
                    <div
                        key={index}
                        className={twJoin('relative flex shrink-0 items-center justify-center p-3 mb-5 border border-1 border-solid border-white rounded-3xl', isLast && 'mr-10')}
                        // style={{ height: src.height, width: src.width }}>
                        style={{ height: '50px', width: src.width }}
                    >
                        <Image src={src} alt="Technology icon" height={40} className="object-contain" />
                    </div>
                )
            })}
        </div>
    ),
        [])

    return (
        <div
            className={twMerge('max-w-full select-none overflow-hidden', className)}
            onPointerEnter={onPointerEnter}
            onPointerLeave={onPointerLeave}
            style={{
                maskImage: 'linear-gradient(to right, transparent 0%, black 30%, black 70%, transparent 100%)',
            }}
        >
            <div ref={movingContainer} className="flex w-fit">
                {list}
                {list}
            </div>
        </div>
    )
}

export default Marquee
