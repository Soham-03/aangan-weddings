# Aangan — Indian Wedding Atelier

A Next.js (App Router) + Tailwind CSS + TypeScript website for an Indian wedding planner.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For production: `npm run build` then `npm start` (or deploy the folder to Vercel).

## Pages (app routing)

| Route | What's there |
| --- | --- |
| `/` | Home — hero, philosophy, ceremonies, regional traditions, process |
| `/ceremonies` | All six celebrations |
| `/ceremonies/[slug]` | `roka`, `haldi`, `mehendi`, `sangeet`, `vivah`, `reception` — moodboard, palette, rituals, regional names |
| `/traditions` | North, South, East, West overview |
| `/traditions/[slug]` | `north-indian`, `south-indian`, `east-indian`, `west-indian` — communities, attire, rituals |
| `/gallery` | Filterable photo gallery with lightbox |
| `/approach` | Philosophy, services, process, destinations |
| `/contact` | Enquiry form |

## Making it yours

- **Studio name, email, phone** → `lib/site.ts`
- **Ceremony content** → `lib/data/ceremonies.ts`
- **Regional traditions** → `lib/data/traditions.ts`
- **Photos** → `lib/images.ts` (one place for every image). They currently load from Pexels' free library.
  To use your own, drop files in `public/photos/` and set `src: "/photos/your-file.jpg"`.
- **Colours & fonts** → `app/globals.css` (`@theme` block)
- **Enquiry form** → `components/EnquiryForm.tsx` shows a thank-you message; hook `onSubmit` up to your email service or an API route to receive enquiries.

Fonts (Cormorant Garamond, Jost, Tiro Devanagari Hindi) are self-hosted via `@fontsource`, so no Google Fonts request is needed.
