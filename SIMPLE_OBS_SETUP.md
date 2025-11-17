# OBS Setup - Simple Instructions

## The Easy Way

1. **First time setup** - Authenticate with Spotify:
   - Run: `npm start`
   - Click "Login with Spotify" in the overlay window
   - Complete the authorization

2. **Run the app** (this starts BOTH the overlay AND the web server):
   ```cmd
   npm start
   ```

3. **In OBS** - Add the overlay as a Browser Source:
   - Right-click your scene → "Add Source" → "Browser"
   - URL: `http://localhost:3000/obs`
   - Width: 420, Height: 120 (adjust as needed)
   - Click OK

4. **Done!** The overlay will now show in OBS and update every 2 seconds

## How It Works

When you run `npm start`:
- ✅ Electron overlay window appears (the floating overlay)
- ✅ Web server starts in background on port 3000
- ✅ OBS Browser Source fetches from that server

## Troubleshooting

**"Failed to fetch" in OBS?**
- Make sure `npm start` is running
- OBS needs to be running at the same time
- Check firewall isn't blocking port 3000

**Overlay shows but doesn't update?**
- Make sure you're playing a song in Spotify
- The overlay refreshes every 2 seconds

**"Not authenticated" message?**
- Run `npm start` and authenticate in the main overlay window
- After that, OBS will show your track

That's it! Use `npm start` and add the browser source in OBS. Much simpler than before.
