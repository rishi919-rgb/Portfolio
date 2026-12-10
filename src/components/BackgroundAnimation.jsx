import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Precomputed deterministic streak configs so renders never re-randomize
const STREAKS = [
    { isVertical: true, pos: 12, duration: 3.4, delay: 0.2, color: 'var(--streak-color)' },
    { isVertical: false, pos: 18, duration: 4.1, delay: 1.5, color: 'var(--aurora-purple)' },
    { isVertical: true, pos: 34, duration: 2.9, delay: 2.7, color: 'var(--aurora-cyan)' },
    { isVertical: false, pos: 46, duration: 3.8, delay: 0.9, color: 'var(--streak-color)' },
    { isVertical: true, pos: 61, duration: 4.4, delay: 3.1, color: 'var(--aurora-purple)' },
    { isVertical: false, pos: 72, duration: 3.2, delay: 4.5, color: 'var(--aurora-cyan)' },
    { isVertical: true, pos: 84, duration: 3.9, delay: 1.8, color: 'var(--streak-color)' },
    { isVertical: false, pos: 88, duration: 4.6, delay: 2.4, color: 'var(--aurora-purple)' },
];

const BackgroundAnimation = () => {
    const { scrollYProgress } = useScroll();
    const [reduceAnimations, setReduceAnimations] = useState(() =>
        typeof window !== 'undefined' &&
        (window.innerWidth <= 768 || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    );

    useEffect(() => {
        const update = () => {
            setReduceAnimations(
                window.innerWidth <= 768 || window.matchMedia('(prefers-reduced-motion: reduce)').matches
            );
        };
        window.addEventListener('resize', update, { passive: true });
        return () => window.removeEventListener('resize', update);
    }, []);

    // GPU-only transforms tied to scroll
    const yAurora1 = useTransform(scrollYProgress, [0, 1], ['0vh', '-65vh']);
    const yAurora2 = useTransform(scrollYProgress, [0, 1], ['0vh', '75vh']);
    const yAurora3 = useTransform(scrollYProgress, [0, 1], ['0vh', '-40vh']);
    const rotateAurora1 = useTransform(scrollYProgress, [0, 1], [0, 360]);
    const rotateAurora2 = useTransform(scrollYProgress, [0, 1], [0, -240]);

    return (
        <div
            aria-hidden="true"
            style={{
                position: 'fixed',
                inset: 0,
                overflow: 'hidden',
                zIndex: -2,
                pointerEvents: 'none',
                background: 'var(--bg-dark)',
                contain: 'strict'
            }}
        >
            {/* --- LAYER 1: The Technical Grid --- */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `
                    linear-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255, 255, 255, 0.07) 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px',
                opacity: 0.85,
                maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
                WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)'
            }} />

            {/* --- LAYER 2: Feather-soft Radial Auroras (zero GPU blur filter cost) --- */}
            <motion.div
                style={{
                    position: 'absolute',
                    top: '-15%',
                    left: '-15%',
                    width: '60vw',
                    height: '60vw',
                    maxWidth: '800px',
                    maxHeight: '800px',
                    background: 'radial-gradient(circle at 45% 45%, var(--aurora-cyan) 0%, transparent 65%)',
                    borderRadius: '50%',
                    opacity: 0.75,
                    y: yAurora1,
                    rotate: rotateAurora1,
                    willChange: 'transform'
                }}
            />

            <motion.div
                style={{
                    position: 'absolute',
                    bottom: '-15%',
                    right: '-15%',
                    width: '65vw',
                    height: '65vw',
                    maxWidth: '900px',
                    maxHeight: '900px',
                    background: 'radial-gradient(circle at 55% 55%, var(--aurora-purple) 0%, transparent 65%)',
                    borderRadius: '50%',
                    opacity: 0.75,
                    y: yAurora2,
                    rotate: rotateAurora2,
                    willChange: 'transform'
                }}
            />

            <motion.div
                style={{
                    position: 'absolute',
                    top: '25%',
                    left: '25%',
                    width: '50vw',
                    height: '50vw',
                    maxWidth: '700px',
                    maxHeight: '700px',
                    background: 'radial-gradient(circle, var(--aurora-core) 0%, transparent 60%)',
                    borderRadius: '50%',
                    opacity: 0.5,
                    y: yAurora3,
                    willChange: 'transform'
                }}
            />

            {/* --- LAYER 3: Lightweight Data Streams (desktop only) --- */}
            {!reduceAnimations && STREAKS.map((s, i) => (
                <motion.div
                    key={`streak-${i}`}
                    style={{
                        position: 'absolute',
                        willChange: 'transform',
                        background: `linear-gradient(${s.isVertical ? 'to bottom' : 'to right'}, transparent, ${s.color}, transparent)`,
                        ...(s.isVertical
                            ? { left: `${s.pos}vw`, width: '1px', height: '14vh', top: '-20vh' }
                            : { top: `${s.pos}vh`, height: '1px', width: '14vw', left: '-20vw' })
                    }}
                    animate={s.isVertical ? { y: ['0vh', '140vh'] } : { x: ['0vw', '140vw'] }}
                    transition={{
                        duration: s.duration,
                        repeat: Infinity,
                        ease: 'linear',
                        delay: s.delay
                    }}
                />
            ))}
        </div>
    );
};

export default BackgroundAnimation;
