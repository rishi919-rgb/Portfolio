import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ScrollShapes = () => {
    const { scrollYProgress } = useScroll();

    // Pure GPU-composited transform mappings (uses y instead of layout-triggering top)
    const yShape1 = useTransform(scrollYProgress, [0, 1], ['5vh', '80vh']);
    const yShape2 = useTransform(scrollYProgress, [0, 1], ['60vh', '-20vh']);
    const rotateShape2 = useTransform(scrollYProgress, [0, 1], [45, -90]);
    const yShape3 = useTransform(scrollYProgress, [0, 1], ['90vh', '10vh']);
    const yShape4 = useTransform(scrollYProgress, [0, 1], ['30vh', '50vh']);
    const rotateShape4 = useTransform(scrollYProgress, [0, 1], [0, 360]);

    const shapeStyles = {
        position: 'fixed',
        top: 0,
        zIndex: -1,
        pointerEvents: 'none',
        willChange: 'transform'
    };

    return (
        <div
            aria-hidden="true"
            style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: -1, overflow: 'hidden', contain: 'strict' }}
        >
            {/* Outline Circle */}
            <motion.div
                style={{
                    ...shapeStyles,
                    y: yShape1,
                    right: '10vw',
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    border: '3px solid var(--secondary)',
                    opacity: 0.2
                }}
            />

            {/* Subtle Floating Triangle */}
            <motion.div
                style={{
                    ...shapeStyles,
                    y: yShape2,
                    right: '15vw',
                    rotate: rotateShape2,
                    color: 'var(--accent-purple)',
                    opacity: 0.2
                }}
            >
                <svg width="40" height="40" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6">
                    <polygon points="50,10 90,90 10,90" />
                </svg>
            </motion.div>

            {/* Hollow Square */}
            <motion.div
                style={{
                    ...shapeStyles,
                    y: yShape3,
                    right: '25vw',
                    width: '90px',
                    height: '90px',
                    border: '3px solid var(--text-muted)',
                    rotate: 25,
                    opacity: 0.1
                }}
            />

            {/* Dotted Circle Outline */}
            <motion.div
                style={{
                    ...shapeStyles,
                    y: yShape4,
                    right: '5vw',
                    width: '180px',
                    height: '180px',
                    borderRadius: '50%',
                    border: '2px dashed var(--primary)',
                    rotate: rotateShape4,
                    opacity: 0.15
                }}
            />
        </div>
    );
};

export default ScrollShapes;
