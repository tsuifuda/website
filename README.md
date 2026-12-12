# Tsuifuda Passkey Vault website

Single-page product site. Open `index.html` in a browser, or run `python3 -m http.server 8000` and open `http://localhost:8000`. No build step or dependencies.

English is the fallback. Japanese browsers select Japanese automatically; the language button or `?lang=ja` / `?lang=en` can override it. The inquiry table is an illustration with fictional data, not a live demo.

The site can be deployed as static files: `index.html` and `assets/`.

## Traffic analytics

The landing page loads GA4 on HTTPS (except local loopback). Advertising signals and personalization are disabled in the website tag. This site has no consent prompt; review applicable consent requirements before deploying to audiences that require consent. The privacy notice is in `privacy.html`.
