import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const detectTouchDevice = () => {
    if (typeof window === 'undefined') return false;
    return (
        window.matchMedia?.('(hover: none) and (pointer: coarse)').matches ||
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0
    );
};

const CustomCursor = () => {
    const [isTouchDevice] = useState(detectTouchDevice);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const outerX = useSpring(cursorX, { damping: 25, stiffness: 200, mass: 0.5 });
    const outerY = useSpring(cursorY, { damping: 25, stiffness: 200, mass: 0.5 });
    const innerX = useSpring(cursorX, { damping: 40, stiffness: 800, mass: 0.1 });
    const innerY = useSpring(cursorY, { damping: 40, stiffness: 800, mass: 0.1 });

    useEffect(() => {
        if (isTouchDevice) return;

        const mouseMove = (e) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        window.addEventListener('mousemove', mouseMove, { passive: true });
        return () => window.removeEventListener('mousemove', mouseMove);
    }, [isTouchDevice, cursorX, cursorY]);

    if (isTouchDevice) return null;

    return (
        <>
            <motion.div
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    border: '1px solid rgba(96, 165, 250, 0.4)',
                    pointerEvents: 'none',
                    zIndex: 99998,
                    x: outerX,
                    y: outerY,
                    translateX: '-50%',
                    translateY: '-50%',
                    backgroundColor: 'rgba(96, 165, 250, 0.05)',
                    boxShadow: '0 0 20px rgba(96, 165, 250, 0.2)',
                    willChange: 'transform'
                }}
            />
            <motion.div
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '8px',
                    height: '8px',
                    backgroundColor: 'var(--primary)',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    zIndex: 99999,
                    x: innerX,
                    y: innerY,
                    translateX: '-50%',
                    translateY: '-50%',
                    boxShadow: '0 0 10px var(--primary)',
                    willChange: 'transform'
                }}
            />
        </>
    );
};

export default CustomCursor;
