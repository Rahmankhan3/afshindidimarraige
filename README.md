# Shiba Afsheen & Shayaan Patel — Wedding Invitation

Independent React/Vite invitation website with an animated envelope entrance and dedicated Wedding and Valima routes.

## Run locally

```bash
npm install
npm run dev
```

Create a production bundle with `npm run build`.

Routes: `/`, `/wedding`, and `/valima`.

The entrance is silent and opens through a seal, flap, and invitation-card animation. Guests can tap the envelope, use the opening button, or skip straight to the celebration. Reduced-motion preferences bypass the opening sequence.

Both celebration pages include mobile navigation and venue directions. The wedding footer links directly to the Valima section. The monogram uses A for Afsheen and S for Shayaan.

Event details live in `src/data.js`. Countdown targets use explicit India time offsets. Google Fonts are loaded with local font fallbacks.

## Deploy to Vercel

Import the `AfshinDidiMarriage` GitHub repository into Vercel. Use the repository root as the Root Directory and select the Vite framework preset. The included `vercel.json` configures `npm run build`, the `dist` output directory, and the routing fallback for direct visits to `/wedding` and `/valima`.

No environment variables are required. Vercel installs dependencies from `package.json` and builds the site; generated files and local preview screenshots are excluded from Git.
