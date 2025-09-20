# Spotify Overlay

A simple Electron overlay that displays your current Spotify track and album cover with OAuth2 authentication.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a Spotify app:
   - Go to [Spotify Developer Console](https://developer.spotify.com/dashboard)
   - Log in with your Spotify account
   - Click "Create App"
   - Fill in app details (name, description)
   - Set redirect URI to: `http://192.168.18.43:5000/callback`
   - Save the app

3. Get your app credentials:
   - Go to your app settings
   - Copy your Client ID and Client Secret
   - Edit `spotify-app-config.json` and replace:
     - `"clientId": "your_client_id_here"` with your actual Client ID
     - `"clientSecret": "your_client_secret_here"` with your actual Client Secret

4. Run the app:
   ```bash
   npm start
   ```

5. Click "Login with Spotify" to authenticate

## Features

- **OAuth2 Authentication** - Simple login with Spotify (no manual token copying)
- **Automatic Token Refresh** - Tokens refresh automatically, no manual intervention needed
- **Album Cover Display** - Shows current track's album artwork
- **Real-time Updates** - Updates every 2 seconds
- **Transparent Overlay** - Stays on top, positioned in top-right corner
- **Persistent Login** - Stays logged in between app restarts

## How OAuth Works

1. Click "Login with Spotify" - opens your browser to Spotify's authorization page
2. Authorize the app - you'll be redirected to a page with an authorization code
3. Copy the code and paste it into the app
4. The app exchanges the code for access and refresh tokens
5. Tokens are saved locally and refresh automatically

## Notes

- Make sure Spotify is actively playing music for the overlay to show track info
- The redirect URI must match exactly in your Spotify app settings
- Tokens are stored locally in `spotify-config.json` (don't share this file)
