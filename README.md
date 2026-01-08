# Bino Buzz

A minimal React + Tailwind single-page app to generate WhatsApp share messages that promote Bino (a WhatsApp-based search tool).

## Running locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Build for production (Vercel-ready):
   ```bash
   npm run build
   ```

## How it works

- Type a search query or click a preset chip to auto-fill.
- Click **Generate Message** to trim and refresh the preview text.
- **Share on WhatsApp** opens `wa.me` with the message pre-encoded via `encodeURIComponent`.
- Tailwind powers the styling with a light startup look.

## Files

- `src/App.jsx` – UI and sharing logic.
- `src/index.css` – Tailwind directives and base styles.
- `tailwind.config.js` / `postcss.config.js` – Tailwind + PostCSS setup.
- `vite.config.js` – Vite + React config.
