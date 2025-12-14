import express from 'express';
import axios from 'axios';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

dotenv.config();

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// In-memory storage for simplicity (In prod, use a DB)
let userStore = {
    accessToken: null,
    refreshToken: null,
    user: null
};

const DISCORD_API = 'https://discord.com/api/v10';
const REDIRECT_URI = process.env.VITE_REDIRECT_URI || 'http://localhost:3001/api/auth/callback';

// 1. Redirect to Discord
app.get('/api/auth/login', (req, res) => {
    const params = new URLSearchParams({
        client_id: process.env.VITE_DISCORD_CLIENT_ID,
        redirect_uri: REDIRECT_URI,
        response_type: 'code',
        scope: 'identify guilds.members.read',
    });

    res.redirect(`${DISCORD_API}/oauth2/authorize?${params}`);
});

// 2. Callback
app.get('/api/auth/callback', async (req, res) => {
    const { code } = req.query;

    if (!code) return res.status(400).send('No code returned');

    try {
        const params = new URLSearchParams({
            client_id: process.env.VITE_DISCORD_CLIENT_ID,
            client_secret: process.env.DISCORD_CLIENT_SECRET,
            grant_type: 'authorization_code',
            code: code.toString(),
            redirect_uri: REDIRECT_URI,
        });

        const tokenRes = await axios.post(`${DISCORD_API}/oauth2/token`, params, {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        });

        const { access_token, refresh_token } = tokenRes.data;

        // Store tokens
        userStore.accessToken = access_token;
        userStore.refreshToken = refresh_token;

        // Fetch initial user data
        await fetchDiscordUser();

        // Redirect to frontend
        res.redirect('http://localhost:5173');
    } catch (error) {
        console.error('Auth Error:', error.response?.data || error.message);
        res.send('Authentication failed.');
    }
});

// 3. Get User Data
app.get('/api/user', async (req, res) => {
    if (!userStore.user && !userStore.accessToken) {
        return res.json({ authenticated: false });
    }

    // Reload data if we have a token
    if (userStore.accessToken) {
        try {
            await fetchDiscordUser();
        } catch (e) {
            return res.json({ authenticated: false, error: "Failed to refresh" });
        }
    }

    res.json({
        authenticated: true,
        user: userStore.user
    });
});

async function fetchDiscordUser() {
    if (!userStore.accessToken) return;

    const userRes = await axios.get(`${DISCORD_API}/users/@me`, {
        headers: { Authorization: `Bearer ${userStore.accessToken}` }
    });

    const { id, avatar, global_name, username, banner, accent_color, bio, public_flags, premium_type } = userRes.data;

    const avatarUrl = avatar
        ? `https://cdn.discordapp.com/avatars/${id}/${avatar}.png`
        : `https://cdn.discordapp.com/embed/avatars/${(id >> 22) % 6}.png`;

    const bannerUrl = banner
        ? `https://cdn.discordapp.com/banners/${id}/${banner}.png?size=600`
        : null;

    // Badge Parsing Logic
    const badges = [];
    if (public_flags & (1 << 0)) badges.push('Staff');
    if (public_flags & (1 << 1)) badges.push('Partner');
    if (public_flags & (1 << 2)) badges.push('HypeSquad');
    if (public_flags & (1 << 3)) badges.push('BugHunter');
    if (public_flags & (1 << 6)) badges.push('HypeSquad Bravery');
    if (public_flags & (1 << 7)) badges.push('HypeSquad Brilliance');
    if (public_flags & (1 << 8)) badges.push('HypeSquad Balance');
    if (public_flags & (1 << 9)) badges.push('Early Supporter');
    if (public_flags & (1 << 22)) badges.push('Active Developer');

    if (premium_type > 0) badges.push('Nitro');

    // Always add theme badge
    if (!badges.includes('Fã da Hello Kitty')) {
        badges.push('Fã da Hello Kitty');
    }

    userStore.user = {
        username: global_name || username,
        tag: username,
        avatarUrl,
        bannerUrl,
        accentColor: accent_color ? `#${accent_color.toString(16)}` : null,
        bio: bio || "Apenas uma fã fofa da Hello Kitty! 🌸",
        badges: badges
    };
}

app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});
