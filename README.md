# TNGS Clothing — Next.js Storefront

Architectural clothing house storefront built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**. Configured with `output: "export"` for instant **\$0/month free static hosting**.

## Key Features
- **Live 4-Style Theme Engine**: Switch the entire site live between `NOIR`, `EDITORIAL`, `CYBER`, and `STUDIO` (palette, typography pairing, border geometry, logo treatment, grid texture).
- **Six Style Worlds**: Interactive expanding desktop showcase & swipeable mobile strip for *Streetwear*, *Quiet Luxury*, *Techwear*, *Avant-Garde*, *Tailored Minimal*, and *Archive Utility*.
- **Interactive Shop-The-Look**: Coordinate pins overlaid on campaign scenes with live garment preview & one-click add-to-bag.
- **Advanced UI & Commerce Flow**: `⌘K` live search, currency toggle (`INR ₹` / `USD $` / `EUR €`), persistent Cart drawer (free-shipping bar + promo code `TNGS10`), Wishlist drawer, Quick View modal, Fit Finder calculator, and Material Telemetry Lab.
- **Mobile Responsive**: Full-screen staggered menu, bottom floating quick dock, touch-friendly swipe strips, fluid typography.
- **TNGS Brand Assets**: Original TNGS geometric crest monogram and texture sourced from `TNGS_invoice_new`.

## Local Development
```bash
npm install
npm run dev
```

## Free Hosting Options (Zero Cost)

### Option 1: Vercel (Recommended — 60 seconds)
1. Push `tngs-clothing` to a GitHub repo.
2. Go to https://vercel.com/new and import the repo.
3. Click **Deploy** (Vercel auto-detects `vercel.json` and `out/`).
4. You immediately get a free `https://tngs-clothing.vercel.app` SSL URL!

### Option 2: Netlify Drop (No Git required!)
1. Run `npm run build` — this creates the static `out/` folder.
2. Go to https://app.netlify.com/drop
3. Drag and drop the `out/` folder right into the browser.
4. Instant free HTTPS link!

### Option 3: Cloudflare Pages
1. Push to GitHub → connect in Cloudflare Pages.
2. Build command: `npm run build`
3. Output directory: `out`
