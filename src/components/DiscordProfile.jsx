import React from 'react';
import '../styles/animations.css';

const DiscordProfile = ({ username, tag, bannerUrl, avatarUrl, badges = [] }) => {
    return (
        <div style={{
            background: 'rgba(255, 255, 255, 0.45)', // Glass effect
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.6)',
            boxShadow: '0 8px 32px 0 rgba(255, 154, 186, 0.25)',
            overflow: 'hidden',
            maxWidth: '340px',
            width: '100%',
            margin: '0 auto',
            transition: 'transform 0.3s ease'
        }}
            className="discord-card hover-lift"
        >
            {/* Banner */}
            <div style={{
                height: '120px',
                backgroundColor: bannerUrl ? 'transparent' : '#ffc2d4',
                backgroundImage: bannerUrl ? `url(${bannerUrl})` : 'none',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative'
            }}>
                {!bannerUrl && <div style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0.2,
                    backgroundImage: 'radial-gradient(#fff 20%, transparent 20%)',
                    backgroundSize: '10px 10px'
                }} />}
            </div>

            {/* Avatar Container */}
            <div style={{
                position: 'relative',
                padding: '0 20px',
                marginBottom: '10px'
            }}>
                <div style={{
                    width: '90px',
                    height: '90px',
                    marginTop: '-45px',
                    borderRadius: '50%',
                    padding: '6px',
                    backgroundColor: 'rgba(255,255,255,0.8)',
                    position: 'relative'
                }}>
                    {/* Hello Kitty Bow Decoration on Avatar */}
                    <div style={{
                        position: 'absolute',
                        top: '-10px',
                        right: '-5px',
                        fontSize: '2rem',
                        zIndex: 10,
                        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                        animation: 'wiggle 3s ease-in-out infinite'
                    }}>🎀</div>

                    <img
                        src={avatarUrl}
                        alt="Avatar"
                        style={{
                            width: '100%',
                            height: '100%',
                            borderRadius: '50%',
                            objectFit: 'cover',
                            border: '2px solid #fff'
                        }}
                    />

                    {/* Status Indicator (Fake Online for aesthetics) */}
                    <div style={{
                        position: 'absolute',
                        bottom: '5px',
                        right: '5px',
                        width: '20px',
                        height: '20px',
                        backgroundColor: '#3ba55c',
                        borderRadius: '50%',
                        border: '4px solid #fff'
                    }} title="Online" />
                </div>
            </div>

            {/* Info */}
            <div style={{ padding: '0 20px 20px' }}>
                <h2 style={{
                    margin: '0',
                    fontSize: '1.4rem',
                    color: '#333',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                }}>
                    {username}
                    <span style={{
                        fontSize: '0.9rem',
                        color: '#888',
                        fontWeight: 'normal'
                    }}>#{tag}</span>
                </h2>

                {/* Badges Row */}
                {badges.length > 0 && (
                    <div style={{
                        display: 'flex',
                        gap: '8px',
                        margin: '8px 0',
                        flexWrap: 'wrap'
                    }}>
                        {badges.map((badge, i) => (
                            <span key={i} style={{
                                background: 'rgba(255, 194, 212, 0.3)',
                                padding: '4px 8px',
                                borderRadius: '8px',
                                fontSize: '0.75rem',
                                color: '#fb6f92',
                                fontWeight: '600',
                                border: '1px solid rgba(251, 111, 146, 0.2)'
                            }}>
                                {badge}
                            </span>
                        ))}
                    </div>
                )}

                {/* Bio */}
                <div style={{
                    marginTop: '12px',
                    padding: '12px',
                    background: 'rgba(255,255,255,0.5)',
                    borderRadius: '12px',
                    fontSize: '0.9rem',
                    color: '#555',
                    lineHeight: '1.5'
                }}>
                    <h3 style={{
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        color: '#fb6f92',
                        margin: '0 0 4px 0'
                    }}>Sobre Mim</h3>
                    <p style={{ margin: 0 }}>
                        Apenas uma fã fofa da Hello Kitty! 🌸 jogando e fazendo amigos!
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DiscordProfile;
