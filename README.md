# Portfolio — Anurag Das

Personal site for an AI engineer: one page with an introduction, about, skills, experience, projects and contact. The design is black and white, with a 3D scene that rearranges itself for each section.

## Stack

- **Next.js** 16 (App Router) with **static export** (`output: "export"`)
- **React** 19, **TypeScript**, **Tailwind CSS** v4
- **Three.js** for the 3D scene
- **Supabase** (client-only) for the contact form
- **Archivo** variable font, via `next/font`

## Editing content

| Path | Purpose |
|------|---------|
| `content/profile.ts` | Bio, results, skills, experience, awards, education, links |
| `content/projects.ts` | Projects. Add entries here; the showcase shows placeholders while the list is empty |
| `lib/seo.ts` | Structured data and `llms.txt`, both built from the content files |
| `components/` | Page sections |
| `lib/scene.ts` | 3D scene and its layout for each section |
| `app/globals.css` | Colours, type and motion |

## Environment variables

Contact submissions use Supabase. Create `.env.local` (not committed) with:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

The form expects a `contact_messages` table (or adjust the insert in `components/Contact.tsx`). A honeypot field reduces simple bot spam.

## Scripts

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site → out/
npm run lint
```

`next build` produces a static `out/` directory suitable for **GitHub Pages**, **Cloudflare Pages**, **Netlify**, S3, etc.

## Resume

The **Resume** button opens the link set as `resume` in `content/profile.ts`.

## License

Private / personal use unless you choose otherwise.
