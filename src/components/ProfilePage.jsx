import React, { useState, useEffect } from 'react';
import DiscordProfile from './DiscordProfile';
import HelloKittyHero from './HelloKittyHero';

const CURIOSITIES = [
    "A Hello Kitty tem a altura de 5 maçãs! 🍎",
    "O peso da Hello Kitty é de 3 maçãs! ⚖️",
    "A melhor amiga da Hello Kitty é sua irmã gêmea, Mimmy! 🎀",
    "A Hello Kitty adora tocar piano! 🎹",
    "A sobremesa favorita dela é torta de maçã da mamãe! 🥧"
];

const FRIENDS = [
    { emoji: '🐸', name: 'Keroppi', color: '#dcfce7' },
    { emoji: '🐰', name: 'My Melody', color: '#fae8ff' },
    { emoji: '🐧', name: 'Badtz-Maru', color: '#f1f5f9' },
    { emoji: '🐶', name: 'Cinnamoroll', color: '#e0f2fe' },
    { emoji: '🍮', name: 'Pompompurin', color: '#fef3c7' },
];

const COLLECTION_ITEMS = [
    { id: 'strawberry', emoji: '🍓', name: 'Moranguinho', unlocked: true, hint: '' },
    { id: 'sakura', emoji: '🌸', name: 'Flor de Sakura', unlocked: true, hint: '' },
    { id: 'cupcake', emoji: '🧁', name: 'Cupcake', unlocked: true, hint: '' },
    { id: 'bow', emoji: '🎀', name: 'Laço', unlocked: true, hint: '' },
    { id: 'balloon', emoji: '🎈', name: 'Balão', unlocked: false, hint: 'Faça login 3 dias seguidos!' },
    { id: 'lollipop', emoji: '🍭', name: 'Doce', unlocked: false, hint: 'Complete seu perfil.' },
    { id: 'unicorn', emoji: '🦄', name: 'Unicórnio', unlocked: false, hint: 'Encontre 5 easter eggs.' },
    { id: 'rainbow', emoji: '🌈', name: 'Arco-íris', unlocked: false, hint: 'Convide um amigo.' },
    { id: 'apple', emoji: '🍎', name: 'Maçã', unlocked: true, hint: '' },
    { id: 'piano', emoji: '🎹', name: 'Piano', unlocked: false, hint: 'Ouça uma música.' },
    { id: 'crown', emoji: '👑', name: 'Coroa', unlocked: false, hint: 'Seja VIP.' },
    { id: 'hat', emoji: '👒', name: 'Chapéu', unlocked: true, hint: '' },
];

const ProfilePage = ({ user }) => {
    const [curiosityIndex, setCuriosityIndex] = useState(0);

    // Calculate progress
    const unlockedCount = COLLECTION_ITEMS.filter(i => i.unlocked).length;
    const totalCount = COLLECTION_ITEMS.length;
    const progressPercent = (unlockedCount / totalCount) * 100;

    useEffect(() => {
        const interval = setInterval(() => {
            setCuriosityIndex((prev) => (prev + 1) % CURIOSITIES.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="animate-fade-in" style={{ padding: '40px 20px', maxWidth: '1000px', margin: '0 auto' }}>

            {/* Header / Mascot */}
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <HelloKittyHero />
                <h2 style={{ color: '#fb6f92', fontSize: '2rem' }}>
                    Bem-vindo(a), {user.username}! ✨
                </h2>
            </div>

            {/* Main Layout Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '30px',
                alignItems: 'start'
            }}>

                {/* Column 1: Main Profile */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <DiscordProfile
                        username={user.username}
                        tag={user.tag}
                        avatarUrl={user.avatarUrl}
                        bannerUrl={user.bannerUrl}
                        badges={user.badges}
                    />

                    {/* Curiosities Card */}
                    <div className="hover-lift" style={{
                        background: '#fff',
                        borderRadius: '24px',
                        padding: '24px',
                        boxShadow: '0 4px 15px rgba(255, 194, 212, 0.4)',
                        textAlign: 'center'
                    }}>
                        <h3 style={{ fontSize: '1.2rem', color: '#fb6f92' }}>🌟 Você Sabia?</h3>
                        <p style={{
                            fontSize: '1rem',
                            color: '#666',
                            minHeight: '3em',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            {CURIOSITIES[curiosityIndex]}
                        </p>
                    </div>
                </div>

                {/* Column 2: Extra Content */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>

                    {/* About Hello Kitty */}
                    <div className="hover-lift" style={{
                        background: '#fff',
                        borderRadius: '24px',
                        padding: '24px',
                        boxShadow: '0 4px 15px rgba(255, 194, 212, 0.4)'
                    }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ fontSize: '1.5rem' }}>🐱</span> Sobre a Hello Kitty
                        </h3>
                        <p style={{ color: '#666', fontSize: '0.95rem' }}>
                            Nascida em Londres, a Hello Kitty é uma amiga para todos! Ela nos ensina que, com amor e carinho, podemos fazer amigos no mundo inteiro. 🌍❤️
                        </p>
                    </div>

                    {/* Friends Section */}
                    <div className="hover-lift" style={{
                        background: '#fff',
                        borderRadius: '24px',
                        padding: '24px',
                        boxShadow: '0 4px 15px rgba(255, 194, 212, 0.4)'
                    }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                            <span style={{ fontSize: '1.5rem' }}>👯‍♀️</span> Amigos Favoritos
                        </h3>
                        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                            {FRIENDS.map((friend) => (
                                <div key={friend.name} title={friend.name} style={{
                                    width: '50px',
                                    height: '50px',
                                    borderRadius: '50%',
                                    background: friend.color,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1.8rem',
                                    cursor: 'help',
                                    transition: 'transform 0.2s',
                                }}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                >
                                    {friend.emoji}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Collection Section */}
                    <div className="hover-lift" style={{
                        background: 'linear-gradient(135deg, #fff 0%, #fff0f5 100%)',
                        borderRadius: '24px',
                        padding: '24px',
                        boxShadow: '0 4px 15px rgba(255, 194, 212, 0.4)',
                        border: '2px dashed #ffc2d4'
                    }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                            <span style={{ fontSize: '1.5rem' }}>👜</span> Minha Coleção
                        </h3>

                        {/* Progress Bar */}
                        <div style={{ marginBottom: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#666', marginBottom: '5px' }}>
                                <span>Progresso</span>
                                <span style={{ fontWeight: 'bold', color: '#fb6f92' }}>{unlockedCount} / {totalCount}</span>
                            </div>
                            <div style={{ width: '100%', height: '10px', background: '#ffe4e6', borderRadius: '5px', overflow: 'hidden' }}>
                                <div style={{
                                    width: `${progressPercent}%`,
                                    height: '100%',
                                    background: '#fb6f92',
                                    borderRadius: '5px',
                                    transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)'
                                }} />
                            </div>
                        </div>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4, 1fr)',
                            gap: '10px'
                        }}>
                            {COLLECTION_ITEMS.map((item) => (
                                <div key={item.id}
                                    className="collection-item" // Class used for Mascot interaction
                                    title={item.unlocked ? item.name : `${item.name} (Bloqueado): ${item.hint}`}
                                    style={{
                                        aspectRatio: '1',
                                        background: item.unlocked ? 'rgba(255,255,255,0.8)' : 'rgba(240,240,240,0.5)',
                                        borderRadius: '12px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '1.5rem',
                                        boxShadow: item.unlocked ? 'inset 0 2px 4px rgba(0,0,0,0.05)' : 'none',
                                        filter: item.unlocked ? 'none' : 'grayscale(100%) opacity(0.5)',
                                        cursor: item.unlocked ? 'default' : 'help',
                                        transition: 'all 0.3s',
                                        position: 'relative'
                                    }}
                                    onMouseEnter={(e) => {
                                        if (item.unlocked) e.currentTarget.style.transform = 'scale(1.1)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'scale(1)';
                                    }}
                                >
                                    {/* Lock Icon Overlay for locked items */}
                                    {!item.unlocked && (
                                        <div style={{
                                            position: 'absolute',
                                            top: '50%',
                                            left: '50%',
                                            transform: 'translate(-50%, -50%)',
                                            fontSize: '1rem',
                                            zIndex: 2
                                        }}>🔒</div>
                                    )}
                                    {item.emoji}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
