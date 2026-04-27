# Africa Media Collective — Website

An editorial, magazine-style portfolio site for the Africa Media Collective.

## Design Direction

- **Typography**: Cormorant Garamond (serif headlines) + DM Sans (body) + DM Mono (labels)
- **Color palette**: Ink black `#111010` · Cream `#faf8f4` · Parchment `#f5f2ed` · Stone `#9a9590` · Gold `#b8903a`
- **Visual tone**: Financial Times × Monocle × luxury consultancy — authoritative, minimal, credible

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Google Fonts (via `next/font`)
- Intersection Observer API (scroll reveal)

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Fonts, metadata, global wrapper
│   ├── page.tsx         # Page composition
│   └── globals.css      # Design tokens, base styles, utilities
└── components/
    ├── Navigation.tsx   # Fixed header, smooth nav, mobile menu
    ├── Hero.tsx         # Full-viewport dark hero
    ├── About.tsx        # Quote, stats grid, capabilities
    ├── Consultants.tsx  # Three editorial profile rows
    ├── Services.tsx     # Roman-numeral service list (dark bg)
    ├── Contact.tsx      # Minimal borderless form
    ├── Footer.tsx       # Clean three-column footer
    └── ScrollReveal.tsx # Intersection observer for fade-up reveals
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# → http://localhost:3000

# Production build
npm run build
npm start
```

## Deployment

Designed for deployment on [Vercel](https://vercel.com):

1. Push to GitHub
2. Import repo in Vercel
3. Deploy (zero config required for Next.js)

## Customisation Notes

### Contact Form
The form currently shows a success state on submit. To wire up email delivery, connect to one of:
- [Resend](https://resend.com) via a Next.js API route (`/app/api/contact/route.ts`)
- [Formspree](https://formspree.io) (change `onSubmit` to POST to their endpoint)
- [SendGrid](https://sendgrid.com)

### Images
The site uses no images by design — the monogram placeholders (`FJ`, `PB`, `CB`) maintain the editorial restraint. If adding portrait photography:
- Use `next/image` with `object-cover`
- Recommend black & white or desaturated treatment to stay on-brand
- Suggested placement: left column of each consultant row

### Analytics
Add to `layout.tsx`:
```tsx
import { GoogleAnalytics } from '@next/third-parties/google'
// <GoogleAnalytics gaId="G-XXXXXXXXXX" />
```

## Color Reference

| Token          | Hex       | Use                        |
|----------------|-----------|----------------------------|
| `ink`          | `#111010` | Primary text, dark bg      |
| `cream`        | `#faf8f4` | Page background            |
| `parchment`    | `#f5f2ed` | Section alternate bg       |
| `stone`        | `#9a9590` | Secondary text, labels     |
| `gold`         | `#b8903a` | Accents, hover states      |
