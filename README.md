# ThirdEye Interior

Premium, AI-inspired business website for **ThirdEye Interior**, a modern interior design studio in India.

The site is built as a high-conversion luxury studio experience with cinematic visuals, scroll-driven room storytelling, lead generation, project showcases, and a polished 2026-style interface.

## Highlights

- Immersive scroll walkthrough: Hall, Kitchen, Bedroom, and Work zones
- AI design intelligence panels for lifestyle, materials, lighting, and budget
- Premium dark/light luxury theme with charcoal, ivory, copper, and gold
- Framer Motion transitions, reveal effects, scanline overlays, and magnetic cards
- Filterable project portfolio with detail pages
- Before/after style project detail experience
- Consultation form and floating WhatsApp CTA
- SEO metadata and `InteriorDesignBusiness` schema
- Mobile-first responsive layout
- Bun-based workflow

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Bun

## Getting Started

Install dependencies:

```bash
bun install
```

Run the development server:

```bash
bun run dev
```

Open:

```text
http://localhost:3000
```

If port `3000` is busy, run:

```bash
bun run dev -- -p 4100
```

Build for production:

```bash
bun run build
```

Start production server:

```bash
bun run start
```

## Project Structure

```text
app/
  layout.tsx
  page.tsx
  globals.css
  projects/[slug]/page.tsx
components/
  HomePage.tsx
  ProjectDetail.tsx
  Motion.tsx
  site-data.ts
```

## Notes

Images are currently remote placeholders from Unsplash. Replace them with original ThirdEye Interior project photography before production launch.

Contact details, WhatsApp number, Instagram links, and map embed are sample placeholders and should be updated with real business information.
