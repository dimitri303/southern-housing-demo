# Southern Housing — Genesys Web Messaging demo

A static, responsive demonstration landing page designed for GitHub Pages. It includes the supplied Genesys Cloud Web Messaging deployment and a fictional resident journey.

> **Demo only:** This is not an official Southern Housing website. Do not use real resident or personal information.

## Files

- `index.html` — page structure and the Genesys bootstrap snippet
- `styles.css` — responsive styling and accessibility states
- `script.js` — mobile navigation, demo notices, and `Messenger.open`
- `404.html` — GitHub Pages fallback
- `.nojekyll` — serves the files directly without Jekyll processing

## Publish with GitHub Pages

1. Create a new GitHub repository, for example `southern-housing-demo`.
2. Upload all files from this folder to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then choose **Save**.
6. Wait for the Pages deployment to complete, then open the URL shown by GitHub.

## Genesys configuration check

The page loads:

- Region: `prod-euc1`
- Bootstrap: `https://apps.mypurecloud.de/genesys-bootstrap/genesys.min.js`
- Deployment ID: `9f2ac6cd-1c6c-4114-900d-8301b0a034b3`

Before the demonstration, ensure the final `https://<account>.github.io/<repository>/` URL is allowed by the Genesys Messenger deployment/domain configuration. A mismatch may allow the page to load while preventing Messenger from opening.

## Local preview

From this directory, run:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

Genesys may also need `http://localhost:8080` on the allowed domains list for local testing.

## Customisation

- Change colours in `:root` at the top of `styles.css`.
- Edit the fictional content in `index.html`.
- Replace the deployment ID only if you intend to use a different Genesys deployment.
- Keep the visible demo disclaimer when presenting to avoid confusing the page with a live resident service.
