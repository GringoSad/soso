import React, { useState, useEffect } from 'react';
import FloatingElements from './components/FloatingElements';
import LoginPage from './components/LoginPage';
import ProfilePage from './components/ProfilePage';
import Mascot from './components/Mascot';
import './index.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      // 1. Check if we are returning from Discord (Auth Code flow)
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get('code');

      if (code) {
        // Clear Code from URL Immediately
        window.history.replaceState({}, document.title, "/");

        try {
          setLoading(true);
          const res = await fetch('/.netlify/functions/discord-auth', {
            method: 'POST',
            body: JSON.stringify({ code }),
          });
          const data = await res.json();

          if (res.ok) {
            setUser(data);
            localStorage.setItem('hk_user_session', JSON.stringify(data));
          } else {
            console.error('Auth Failed:', data);
          }
        } catch (error) {
          console.error('Network Error:', error);
        } finally {
          setLoading(false);
        }
        return;
      }

      // 2. Check Local Storage for existing session
      const savedUser = localStorage.getItem('hk_user_session');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }

      setLoading(false);
    };

    checkAuth();
  }, []);

  const handleLogin = () => {
    // Construct OAuth URL Client-Side
    const clientId = import.meta.env.VITE_DISCORD_CLIENT_ID;
    const redirectUri = import.meta.env.VITE_REDIRECT_URI; // Be sure this is set in .env
    const scope = 'identify guilds.members.read';

    // Safety check
    if (!clientId || !redirectUri) {
      alert("Configuração de Ambiente Faltando! Verifique VITE_DISCORD_CLIENT_ID e VITE_REDIRECT_URI");
      return;
    }

    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: 'code',
      scope: scope,
    });

    window.location.href = `https://discord.com/api/v10/oauth2/authorize?${params}`;
  };

  const handleLogout = () => {
    localStorage.removeItem('hk_user_session');
    setUser(null);
  };

  if (loading) {
    return (
      <div className="app-container" style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(circle at 50% 50%, var(--hk-white), var(--hk-pink-light))'
      }}>
        <FloatingElements />
        <div style={{
          fontSize: '1.5rem',
          color: '#fb6f92',
          fontWeight: 'bold',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px'
        }}>
          <div className="animate-wiggle" style={{ fontSize: '3rem' }}>🎀</div>
          Carregando Fofura...
        </div>
      </div>
    );
  }

  return (
    <div className="app-container" style={{
      position: 'relative',
      minHeight: '100vh',
      overflowX: 'hidden' // Prevent horizontal scroll
    }}>
      <FloatingElements />

      <main style={{ position: 'relative', zIndex: 1 }}>
        {user ? (
          <div>
            <ProfilePage user={user} />
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <button onClick={handleLogout} style={{
                padding: '8px 16px',
                background: 'rgba(255, 255, 255, 0.5)',
                border: '1px solid #fb6f92',
                borderRadius: '20px',
                color: '#fb6f92',
                cursor: 'pointer'
              }}>Sair</button>
            </div>
          </div>
        ) : (
          <LoginPage onLogin={handleLogin} />
        )}

        <footer style={{
          textAlign: 'center',
          padding: '20px',
          color: 'rgba(255, 111, 146, 0.6)',
          fontSize: '0.85rem',
          marginTop: 'auto'
        }}>
          <p>© 2025 Mundo da Hello Kitty. by: gringuh_sad</p>
        </footer>
      </main>
      <Mascot />
    </div>
  );
}

export default App;

