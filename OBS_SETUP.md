# OBS Integration Setup Guide

## Quick Start

1. **Install dependencies** (if not already done):
   ```cmd
   npm install
   ```

2. **Configure Spotify credentials**:
   - Follow the main README setup to get your Spotify API keys
   - Edit `spotify-overlay-app-config.json` with your Client ID and Secret

3. **Start the web server**:
   ```cmd
   npm start:web
   ```
   
   You should see:
   ```
   🎵 Spotify Overlay web server running at http://localhost:3000
   📺 Add to OBS as Browser Source: http://localhost:3000/obs
   ```

4. **Add to OBS**:
   - In OBS, right-click your scene
   - Select "Add Source" → "Browser"
   - Enter URL: `http://localhost:3000/obs`
   - Set resolution (suggested: 420x120 for compact overlay)
   - Click OK

5. **Authenticate**:
   - Click the "Login with Spotify" button in the overlay
   - Authorize in your browser
   - The overlay will start showing your current track

## Features

✅ **Real-time updates** - Track info updates every 2 seconds
✅ **Album artwork** - Shows album cover when available
✅ **Track info** - Displays song name and artist
✅ **Light on resources** - Minimal CPU/memory usage
✅ **No affiliation required** - Works independently from Spotify desktop app

## Troubleshooting

### "Connection refused" error
- Make sure you ran `npm start:web`
- Check if port 3000 is in use: `netstat -ano | findstr :3000`
- Try a different port (edit main.js setupWebServer function)

### Overlay shows "Not authenticated"
- Click the login button in the overlay
- If browser doesn't open, manually visit: http://localhost:3000
- Complete the Spotify authorization

### Track info not updating
- Verify Spotify is playing music on any device
- Check authentication by visiting: http://localhost:3000
- Refresh the browser source in OBS (right-click → Refresh)

### "No track playing" message
- Start playing a track in Spotify
- It may take a few seconds to appear

## Advanced Setup

### Remote Access
To access from another machine on your network:

1. Find your computer's IP address:
   ```cmd
   ipconfig
   ```
   Look for "IPv4 Address" (e.g., 192.168.1.100)

2. In OBS, use: `http://YOUR_IP:3000/obs`

### Custom Port
Edit `main.js` and change:
```javascript
webServer = webApp.listen(3000, () => {
```
to your desired port (e.g., 8080)

### Both Electron + OBS
Run in two separate terminals:

Terminal 1:
```cmd
npm start:web
```

Terminal 2:
```cmd
npm start
```

This lets you have both the overlay window and OBS overlay simultaneously.

## API Reference

The web server also exposes REST endpoints:

- `GET /api/current-track` - Returns current track JSON
- `GET /api/auth-status` - Returns authentication status
- `POST /api/start-oauth` - Initiates Spotify login

Example:
```bash
curl http://localhost:3000/api/current-track
```

Returns:
```json
{
  "name": "Song Title",
  "artist": "Artist Name",
  "album": "Album Name",
  "albumCover": "https://...",
  "isPlaying": true,
  "progress": 45000,
  "duration": 180000
}
```

## Security Notes

- The web server runs locally (http://localhost)
- Your Spotify tokens are stored in `spotify-overlay-keys.json` (local only)
- Never expose the web server to the internet
- The tokens file contains sensitive data - do not share it

## Support

If you encounter issues:
1. Check the console output for error messages
2. Verify Spotify API credentials are correct
3. Ensure firewall isn't blocking port 3000
4. Try restarting both the app and OBS
