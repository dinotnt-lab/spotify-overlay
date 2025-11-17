# OBS Integration Complete ✅

Your Spotify Overlay app now works with OBS! Here's what was added:

## Changes Made

### 1. **Web Server Support** 
- Added Express.js web server on port 3000
- Server runs alongside or independently of Electron overlay
- CORS enabled for browser access

### 2. **New Files Created**
- `obs-overlay.html` - OBS-optimized overlay with auto-refresh polling
- `OBS_SETUP.md` - Dedicated OBS setup guide
- Rest API endpoints for track data

### 3. **Updated Files**
- `package.json` - Added Express and CORS dependencies, new `start:web` script
- `main.js` - Added web server, API endpoints, dual-mode support
- `README.md` - Added OBS setup instructions and troubleshooting

### 4. **New NPM Script**
```bash
npm start:web    # Run web server only (for OBS)
npm start        # Run Electron overlay (original mode)
```

## Quick Start for OBS

1. **Install new dependencies**:
   ```cmd
   npm install
   ```

2. **Start the web server**:
   ```cmd
   npm start:web
   ```

3. **In OBS**:
   - Add Browser Source
   - URL: `http://localhost:3000/obs`
   - Size: 420x120 (or adjust as needed)
   - Done! It will auto-update every 2 seconds

## How It Works

### Web Server Mode (`npm start:web`)
- Runs as a lightweight Node.js server
- Serves overlay HTML and REST API
- No Electron window created
- Polls Spotify API every 2 seconds
- Perfect for OBS integration

### API Endpoints
```
GET  /api/current-track  → Current playing track info
GET  /api/auth-status    → Authentication status  
POST /api/start-oauth    → Initiate Spotify login
GET  /obs                → OBS overlay HTML
```

### Electron Mode (`npm start` - original)
- Still works exactly as before
- Desktop overlay window
- Tray icon with controls
- Local UI for authentication

### Dual Mode
You can run BOTH simultaneously:
```cmd
# Terminal 1
npm start:web

# Terminal 2  
npm start
```

## OBS Integration Features

✨ **Live Updates** - Track updates every 2 seconds
🎨 **Album Art** - Displays album cover when available
🎵 **Song Info** - Shows song name and artist
⚡ **Lightweight** - Minimal CPU/memory usage
🔄 **Auto-Refresh** - No manual refresh needed
🌐 **Network Ready** - Can be accessed from other machines on network

## File Locations

Key files for OBS:
- Main server: `main.js`
- OBS HTML: `obs-overlay.html`
- Web API: Endpoints defined in `main.js` `setupWebServer()` function
- Config: `spotify-overlay-app-config.json` (Spotify credentials)
- Auth tokens: `spotify-overlay-keys.json` (secure, local only)

## Important Notes

🔐 **Security**: 
- Web server runs on localhost only
- Tokens stored locally in `spotify-overlay-keys.json`
- Never expose web server to internet without authentication

📱 **Remote Access**:
- Can access from other machines on same network
- Use your computer's IP: `http://192.168.x.x:3000/obs`
- Ensure firewall allows port 3000

🎮 **Browser Source Settings in OBS**:
- ✅ "Shutdown source when not visible" - Recommended (saves CPU)
- ✅ "Refresh browser when scene becomes active" - Optional
- Set custom CSS if needed for styling

## Troubleshooting

**"Connection refused"** → Make sure `npm start:web` is running

**"Not authenticated"** → Click login button in overlay, authorize in browser

**Track info doesn't update** → Verify Spotify is playing, check `http://localhost:3000`

**OBS can't connect** → Check firewall, restart server, verify URL

See `OBS_SETUP.md` for more detailed troubleshooting.

## Next Steps

1. Run `npm install` to get new dependencies
2. Try `npm start:web` 
3. Add Browser Source in OBS with URL `http://localhost:3000/obs`
4. Authenticate with Spotify
5. Enjoy your overlay in OBS!

---

**Questions?** Check the README.md or OBS_SETUP.md for detailed guides!
