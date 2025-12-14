import React from 'react';
import HelloKittyHero from './HelloKittyHero';

const LoginPage = ({ onLogin }) => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '80vh',
            textAlign: 'center',
            padding: '20px',
            position: 'relative',
            zIndex: 1
        }}>
            <div className="animate-fade-in">
                <HelloKittyHero />

                <h1 style={{
                    color: '#fb6f92',
                    fontSize: '3rem',
                    marginBottom: '10px',
                    textShadow: '2px 2px 0px #fff'
                }}>
                    Mundo da Hello Kitty
                </h1>

                <p style={{
                    fontSize: '1.2rem',
                    color: '#888',
                    marginBottom: '40px',
                    maxWidth: '400px'
                }}>
                    Um lugar seguro e fofo para compartilhar alegria! ✨
                </p>

                <button
                    onClick={onLogin}
                    style={{
                        background: '#5865F2', // Discord Blue, but maybe softer?
                        border: '2px solid #fff',
                        padding: '12px 30px',
                        borderRadius: '50px',
                        color: '#fff',
                        fontSize: '1.1rem',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        cursor: 'pointer',
                        boxShadow: '0 4px 15px rgba(88, 101, 242, 0.4)',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                        margin: '0 auto'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px) scale(1.05)';
                        e.currentTarget.style.boxShadow = '0 6px 20px rgba(88, 101, 242, 0.6)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0) scale(1)';
                        e.currentTarget.style.boxShadow = '0 4px 15px rgba(88, 101, 242, 0.4)';
                    }}
                >
                    <span style={{ fontSize: '1.4rem' }}>🎮</span>
                    Entrar com Discord
                </button>

                {/* Decorative subtle elements */}
                <div style={{
                    marginTop: '60px',
                    display: 'flex',
                    gap: '20px',
                    justifyContent: 'center',
                    opacity: 0.6,
                    fontSize: '1.5rem'
                }}>
                    <span className="animate-wiggle" style={{ animationDelay: '0s' }}>🎀</span>
                    <span className="animate-wiggle" style={{ animationDelay: '0.5s' }}>💕</span>
                    <span className="animate-wiggle" style={{ animationDelay: '1s' }}>🌟</span>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
