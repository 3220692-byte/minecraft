# Traffic Ahead (Telangana and India)

Live routes, traffic, incidents and spoken turn-by-turn directions using TomTom.
Your main API key stays on the server. It is never sent to the browser.

## Files
- `public/index.html` the app (installable on a phone as a PWA)
- `public/manifest.json`, `public/sw.js`, `public/icon-*.png` make it installable
- `netlify/functions/tt.mjs` server proxy for Search, Routing and Incidents (adds your key)
- `netlify/functions/cfg.mjs` gives the browser the map-tile key
- `netlify.toml` Netlify settings

## Keys (create two in the TomTom dashboard)
1. `TOMTOM_KEY` for Search, Routing and Traffic Incidents. Server only.
2. `TOMTOM_TILE_KEY` for Map Display and Traffic Flow tiles only.
   Visible in the browser, so restrict it to your Netlify domain.

## Deploy (functions need CLI or Git, not drag and drop)
Option A, Netlify CLI:
    npm i -g netlify-cli
    netlify login
    netlify init            # create a new site
    netlify env:set TOMTOM_KEY "your-server-key"
    netlify env:set TOMTOM_TILE_KEY "your-tile-key"
    netlify deploy --prod

Option B, Git: push this folder to GitHub, import it in Netlify, then add
both variables under Site configuration > Environment variables and redeploy.

## Use on a phone
Open your Netlify address in Chrome, then menu > Add to Home screen.
Voice and location need HTTPS, which Netlify provides.
