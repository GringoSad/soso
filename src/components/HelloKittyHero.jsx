import React, { useState } from 'react';
import '../styles/animations.css';

const HelloKittyHero = () => {
    const [isWinking, setIsWinking] = useState(false);

    const handleInteraction = () => {
        setIsWinking(true);
        setTimeout(() => setIsWinking(false), 500); // Pisca por 500ms
    };

    return (
        <div
            style={{
                position: 'relative',
                height: '300px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '40px'
            }}
            onMouseEnter={handleInteraction}
            onClick={handleInteraction}
        >
            {/* Halo / Aura effect */}
            <div style={{
                position: 'absolute',
                width: '250px',
                height: '250px',
                background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)',
                borderRadius: '50%',
                zIndex: -1,
                animation: 'pulse 3s infinite ease-in-out'
            }} />

            {/* Hello Kitty Image Container */}
            <div style={{
                cursor: 'pointer',
                transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                transform: isWinking ? 'scale(1.1) rotate(5deg)' : 'scale(1)',
                filter: 'drop-shadow(0 10px 15px rgba(255, 105, 180, 0.3))'
            }}
                className="animate-float"
            >
                {/* Usando uma imagem PNG transparente de alta qualidade da Hello Kitty */}
                {/* Fallback para um emoji gigante caso a imagem falhe, mas tentando URL primeiro */}
                <img
                    src="https://www.sanrio.com.br/wp-content/uploads/2016/08/hello-kitty.png"
                    alt="Hello Kitty"
                    style={{
                        height: '220px',
                        objectFit: 'contain',
                        display: 'block'
                    }}
                    onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                    }}
                />
                {/* Fallback visual puramente CSS/Emoji se a imagem quebrar */}
                <div style={{ display: 'none', fontSize: '8rem' }}>
                    🐱🎀
                </div>
            </div>

            {/* Balão de fala interativo */}
            <div style={{
                position: 'absolute',
                top: '20px',
                right: '25%',
                background: '#fff',
                padding: '12px 20px',
                borderRadius: '20px',
                borderBottomLeftRadius: '0',
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                fontSize: '0.9rem',
                color: '#ff69b4',
                fontWeight: 'bold',
                opacity: isWinking ? 1 : 0,
                transform: isWinking ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.8)',
                transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)'
            }}>
                Olá Amigo! 💕
            </div>
        </div>
    );
};

export default HelloKittyHero;
