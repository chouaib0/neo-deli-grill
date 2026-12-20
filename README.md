# Neo Deli Grill — Website

Marketing + ordering website for **Neo Deli Grill** (deli-grill, healthy bowls & sandwiches), 215 Bd d'Anfa, Casablanca.

- **Live menu ordering** — every dish has a quantity stepper and a "Commander" button that opens WhatsApp with a pre-filled message (item, quantity, unit price, total)
- **Google review & directions CTAs** — "Laisser un avis sur Google" opens the review form (place ID `ChIJn95mLj_Tpw0RBzEVokzuuWc`); "Itinéraire" buttons open Google Maps directions to the restaurant
- **Bilingual FR / EN** — toggle in the navbar, visitor preference saved in the browser
- **4.8 / 1,651 Google reviews** displayed with links to Google Maps and Instagram
- **Location & hours** — OpenStreetMap embed, address, opening hours, click-to-call
- Mobile-first responsive design, dark theme, zero backend (all ordering goes through WhatsApp)

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, static prerendering)
- [React 19](https://react.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [lucide-react](https://lucide.dev) icons

Requires **Node.js 20.9+**.

## Quick start (local)

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Deploy on Vercel (recommended)

1. Push this folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Neo Deli Grill website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new), **Import** the repository.
3. Click **Deploy** — no configuration needed (Vercel auto-detects Next.js).
4. Optional: add your custom domain in *Project → Settings → Domains*.

Alternatively, deploy from the command line without GitHub:

```bash
npm i -g vercel
vercel
```

## Updating content

All business data is centralized — no need to touch components:

| What | Where |
| --- | --- |
| Phone, WhatsApp number, address, hours, Google place ID, review/directions links | `lib/constants.js` |
| Menu items, prices, categories, photos | `lib/menu.js` |
| All texts (French + English) | `lib/i18n.js` |

Photos live in `public/images/` — replace a file keeping the same name and it updates everywhere.

## Notes

- The site is fully static (no API routes, no database) — it also works on any Node host or static export.
- WhatsApp ordering requires no API key: it uses a `wa.me` deep link with a pre-filled message.
