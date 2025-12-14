import React, { useMemo } from 'react';
import '../styles/animations.css';

// Expanded Kawaii / Hello Kitty Palette Emojis & Symbols
const ITEMS = [
    '🎀', '🌸', '💕', '🐱', '✨', '🍓', '🧁', '🍦', '🍒', '☁️',
    '🎈', '🍭', '🦄', '⭐', '🌈', '👒', '🍬', '🏰', '🍪', '🥛'
];

const FloatingElements = () => {
    // Initialize random elements with "depth" (speed factor)
    const elements = useMemo(() => {
        return Array.from({ length: 25 }).map((_, i) => ({
            id: i,
            emoji: ITEMS[Math.floor(Math.random() * ITEMS.length)],
            left: Math.random() * 100, // %
            top: Math.random() * 100, // %
            size: 1 + Math.random() * 2, // rem
            delay: Math.random() * 5, // s
            duration: 8 + Math.random() * 10, // s
        }));
    }, []);

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 0,
                overflow: 'hidden',
            }}
        >
            {/* Background Gradient Layer for "Pastel Atmosphere" */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.8), rgba(255, 194, 212, 0.1))',
                zIndex: -1
            }} />

            {elements.map((el) => (
                <div
                    key={el.id}
                    style={{
                        position: 'absolute',
                        left: `${el.left}%`,
                        top: `${el.top}%`,
                        opacity: 0.6,
                        animation: `float ${el.duration}s ease-in-out infinite`,
                        animationDelay: `${el.delay}s`,
                        fontSize: `${el.size}rem`,
                        filter: 'blur(0.5px) drop-shadow(0 2px 4px rgba(255,192,203,0.3))'
                    }}
                >
                    {el.emoji}
                </div>
            ))}
        </div>
    );
};

export default FloatingElements;
