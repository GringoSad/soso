const axios = require('axios');

exports.handler = async function (event, context) {
    // Only allow POST requests
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    const { code } = JSON.parse(event.body);

    if (!code) {
        return { statusCode: 400, body: JSON.stringify({ error: 'No code provided' }) };
    }

    const DISCORD_CLIENT_ID = process.env.VITE_DISCORD_CLIENT_ID;
    const DISCORD_CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET;
    // This must match exactly what you sent in the authorize step
    const REDIRECT_URI = process.env.VITE_REDIRECT_URI;

    try {
        const params = new URLSearchParams({
            client_id: DISCORD_CLIENT_ID,
            client_secret: DISCORD_CLIENT_SECRET,
            grant_type: 'authorization_code',
            code: code,
            redirect_uri: REDIRECT_URI,
        });

        // 1. Exchange code for tokens
        const tokenRes = await axios.post('https://discord.com/api/v10/oauth2/token', params, {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        });

        const { access_token, refresh_token } = tokenRes.data;

        // 2. Fetch User Data
        const userRes = await axios.get('https://discord.com/api/v10/users/@me', {
            headers: { Authorization: `Bearer ${access_token}` }
        });

        const { id, avatar, global_name, username, banner, accent_color, bio, public_flags, premium_type } = userRes.data;

        // Helper: Construct URLs
        const avatarUrl = avatar
            ? `https://cdn.discordapp.com/avatars/${id}/${avatar}.png`
            : `https://cdn.discordapp.com/embed/avatars/${(id >> 22) % 6}.png`;

        const bannerUrl = banner
            ? `https://cdn.discordapp.com/banners/${id}/${banner}.png?size=600`
            : null;

        // Helper: Parse Badges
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

        // In this specific app, we always give the fan badge
        if (!badges.includes('Fã da Hello Kitty')) {
            badges.push('Fã da Hello Kitty');
        }

        const userData = {
            username: global_name || username,
            tag: username,
            avatarUrl,
            bannerUrl,
            accentColor: accent_color ? `#${accent_color.toString(16)}` : null,
            bio: bio || "Apenas uma fã fofa da Hello Kitty! 🌸",
            badges
        };

        return {
            statusCode: 200,
            body: JSON.stringify(userData),
        };

    } catch (error) {
        console.error('Auth Error:', error.response?.data || error.message);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Authentication failed', details: error.response?.data || error.message }),
        };
    }
};
