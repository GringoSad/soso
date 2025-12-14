import React, { useState, useEffect, useRef } from 'react';

const Mascot = () => {
    const [animationState, setAnimationState] = useState('idle'); // idle, blink, wave, happy
    const [isVisible, setIsVisible] = useState(false);
    const mascotRef = useRef(null);
    const timeoutRef = useRef(null);

    // Show mascot with a slight delay for effect
    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    // Random animations (Blink and Wave)
    useEffect(() => {
        const triggerRandomAnimation = () => {
            const random = Math.random();
            if (random < 0.7) {
                // Blink
                setAnimationState('blink');
                setTimeout(() => setAnimationState('idle'), 200);
            } else {
                // Wave
                setAnimationState('wave');
                setTimeout(() => setAnimationState('idle'), 2000);
            }

            // Schedule next animation between 5s and 15s
            timeoutRef.current = setTimeout(triggerRandomAnimation, Math.random() * 10000 + 5000);
        };

        timeoutRef.current = setTimeout(triggerRandomAnimation, 5000);

        return () => clearTimeout(timeoutRef.current);
    }, []);

    // React to global hover events (Cards)
    useEffect(() => {
        const handleGlobalHover = (e) => {
            // Check if hovered element is a card with 'hover-card' or generic 'hover-lift' class
            if (e.target.closest('.hover-lift') || e.target.closest('.collection-item')) {
                if (animationState === 'idle') {
                    setAnimationState('happy');
                    // Reset after short duration
                    setTimeout(() => setAnimationState((prev) => prev === 'happy' ? 'idle' : prev), 1000);
                }
            }
        };

        // React to global click events (Buttons)
        const handleGlobalClick = (e) => {
            if (e.target.tagName === 'BUTTON' || e.target.closest('button') || e.target.closest('.clickable')) {
                setAnimationState('jump');
                setTimeout(() => setAnimationState('idle'), 600);
            }
        };

        window.addEventListener('mouseover', handleGlobalHover);
        window.addEventListener('click', handleGlobalClick);

        return () => {
            window.removeEventListener('mouseover', handleGlobalHover);
            window.removeEventListener('click', handleGlobalClick);
        };
    }, [animationState]);

    const handleMascotHover = () => {
        setAnimationState('wave');
        setTimeout(() => setAnimationState('idle'), 2000);
    };

    const handleMascotClick = () => {
        setAnimationState('jump');
        setTimeout(() => setAnimationState('idle'), 600);
    };

    // Animation Styles
    const getTransform = () => {
        switch (animationState) {
            case 'wave': return 'rotate(10deg) scale(1.1)';
            case 'happy': return 'translateY(-5px) scale(1.05)';
            case 'jump': return 'translateY(-15px) scale(1.1)';
            case 'blink': return 'scaleY(0.95)'; // Subtle "squash" for blink substitute
            default: return 'none';
        }
    };

    return (
        <div
            ref={mascotRef}
            style={{
                position: 'fixed',
                bottom: '20px',
                right: '20px',
                zIndex: 9999,
                width: '100px', // Small and discreet
                height: '100px',
                pointerEvents: 'auto',
                transition: 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 1s',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(100px)',
                cursor: 'pointer'
            }}
            onMouseEnter={handleMascotHover}
            onClick={handleMascotClick}
            title="Olá! Eu sou a Hello Kitty!"
        >
            {/* Using the image URL from HelloKittyHero as a reliable base */}
            <img
                src="https://www.pngall.com/wp-content/uploads/17/Delightful-Cat-Logo-Concept-PNG.png"
                alt="Mascot Hello Kitty"
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.1))',
                    transform: getTransform(),
                    transition: 'transform 0.3s ease-in-out',
                    transformOrigin: 'bottom center'
                }}
            />

            {/* Blinking Eyes Overlay (CSS Trick) - Only visible when blinking */}
            {animationState === 'blink' && (
                <div style={{
                    position: 'absolute',
                    top: '40%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '40px',
                    height: '10px',
                    display: 'flex',
                    justifyContent: 'space-between'
                }}>
                    {/* These are approximations for eye positions, might need tuning or just rely on image squash */}
                </div>
            )}
        </div>
    );
};

export default Mascot;
