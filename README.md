# Spotify Overlay

A simple Electron overlay that displays your current Spotify track and album cover with OAuth2 authentication. Now works with OBS as a browser source!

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
   - Set redirect URI to: `http://127.0.0.1:8888/callback`
   - Save the app

3. Get your app credentials:
   - Go to your app settings
   - Copy your Client ID and Client Secret
   - Edit `spotify-overlay-app-config.json` and replace:
     - `"clientId": "your_client_id_here"` with your actual Client ID
     - `"clientSecret": "your_client_secret_here"` with your actual Client Secret

4. Run the app:
   ```bash
   npm start
   ```

5. Click "Login with Spotify" to authenticate

## Usage Modes

### Electron Overlay Mode (Default)
Run the app as a desktop overlay window:
```bash
npm start
```

### Web Server Mode (For OBS)
Run as a web server for OBS browser source:
```bash
npm start:web
```

This will start a web server at `http://localhost:3000`

## OBS Setup

### Method 1: Using OBS Browser Source

1. Make sure the app is running with web server mode:
   ```bash
   npm start:web
   ```

2. In OBS, add a Browser Source:
   - Right-click on your Scene
   - Select "Add Source" > "Browser"
   - Set the URL to: `http://localhost:3000/obs`
   - Adjust the width and height as needed (recommended: 420x120 or similar)
   - Check "Shutdown source when not visible" (optional, to save CPU)

3. Authenticate with Spotify when prompted in the overlay

### Method 2: Running Both Modes Simultaneously

You can run both the Electron overlay AND the web server at the same time:
- Keep a terminal running with `npm start:web`
- Run `npm start` in another terminal or just open the app normally

The web server will serve the overlay to OBS while the Electron window runs independently.

## Features

### Electron Overlay Features
- Draggable overlay window
- Click-through mode for mouse passthrough
- Auto-resize to fit title
- Play/Pause, Skip Next, Skip Previous controls (Electron mode only)
- Tray icon with quick controls

### Web Server Features
- Serves current Spotify track info via REST API
- Auto-refreshing overlay for OBS
- Works from any machine on your network
- Lightweight polling for minimal CPU usage

## Tray Icon (Electron Mode)

 - This creates a tray icon that'll appear on your taskbar
 - It contains the following settings:
   - Show/Hide - Shows or hides the window
   - Toggle click through
      - On: you can click through the window
      - Off: you can resize the window, use the previous, play or skip buttons and move the window
   - Auto resize to fit title - When toggled on it makes the window automatically change size to fit the song name/artist

## Configuration

### Web Server Port
The web server runs on port 3000 by default. To change this, modify the port in `main.js` in the `setupWebServer()` function.

### API Endpoints

When running in web server mode, the following API endpoints are available:

- `GET /api/current-track` - Get current Spotify track info
- `GET /api/auth-status` - Check authentication status
- `POST /api/start-oauth` - Initiate Spotify OAuth flow
- `GET /obs` - Get the OBS-optimized HTML overlay

## Notes

DO NOT SHARE `spotify-overlay-keys.json`. It contains keys that could be used to gain access to your account.

## Troubleshooting

### OBS not showing the overlay
- Make sure the web server is running (`npm start:web`)
- Check that the URL in OBS is correct: `http://localhost:3000/obs`
- Try refreshing the browser source in OBS
- Check your firewall settings

### Track info not updating
- Verify you're authenticated by visiting `http://localhost:3000` in a browser
- Check that Spotify is playing on a device
- Ensure your Spotify app hasn't revoked the token (re-authenticate if needed)

### Web server won't start
- Check if port 3000 is already in use
- Try running with admin privileges
- Check the console for specific error messages
