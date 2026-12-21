# Deepak Bansal — portfolio

Next.js App Router, TypeScript and Tailwind CSS. The page is statically rendered with client-side enhancements for navigation, portraits and galleries.

```bash
npm install
npm run dev
npm run lint
npm run build && npm start
```

## Editing content

| File | What it controls |
| --- | --- |
| `src/content/site.ts` | Profile, bio, statistics, navigation, contact links and résumé path |
| `src/content/work.ts` | Project summaries, technical notes, results, illustration choices and earlier work |
| `src/content/skills.ts` | Skill groups and logos from `simple-icons` |
| `src/content/experience.ts` | Roles, award photos and additional recognition |

Replace the résumé at `public/Deepak-Bansal-Resume.pdf`. Award photos live in `public/awards/`.

The hybrid portrait uses the original `public/deepak-bansal.png`. The photo, code and static fallback share the hand-traced `portraitOutline` in `src/lib/portrait.ts`. When changing photos, retrace the outline in an 800 × 800 coordinate system and check the hairline against the new background. The canvas draws the photo and code layers once. Floating code and particles animate while visible and respect the device’s reduced-motion setting.

<details>
<summary>Earlier cutout experiment (unused in the hero)</summary>

I used the built-in image generator with `public/deepak-bansal.png` as the source and transparency enabled. The output is `public/deepak-bansal-hero.png`.

> Remove only the light beige studio background from the supplied original portrait and return a transparent PNG cutout. Preserve the exact original photograph, full color, 1:1 square crop, subject size, head position, identity, glasses with reflections, face, hairstyle, ears including both earlobes, beard, both shoulders, complete outline of the sleeves and crossed arms as visible down to the original bottom edge. Trace the fine contours carefully. No retouching, no new details, no white halo, no stroke or shadow, no transparency inside the face or jacket. The person must stay identical. Do not add text, effects, background, or borders.

</details>

The layout imports Tailwind from `src/app/globals.css` and the design system and responsive layouts from `src/app/portfolio.css`. The project illustrations are generated in `src/components/ProjectArt.tsx`.

## Before deploying

Set `NEXT_PUBLIC_SITE_URL` as shown in `.env.example` so canonical URLs and social previews point to the public domain.

## Cloud marks

The local logos in `public/logos/` use the [AWS wordmark](https://commons.wikimedia.org/wiki/File:Amazon_Web_Services_Logo.svg) with white lettering for the dark background and the [Microsoft Azure icon](https://commons.wikimedia.org/wiki/File:Microsoft_Azure.svg).
