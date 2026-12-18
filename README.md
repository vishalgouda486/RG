# The Day My World Found Its Colours

A silent, local-first story from Vishal to Rakhi. Built with Next.js App Router, React, TypeScript, Tailwind, GSAP ScrollTrigger, Canvas, Three.js, React Three Fiber and Drei. All fonts and artwork ship with the export. No application backend, analytics, external media, audio or API keys.

## Two editions

The original project deploys from `main`. This edition uses `refined` with a separate Netlify project. Keep the branches separate to preserve both links. Each site builds with `npm run build` and serves `out`. Treat both the repository and public deployments as readable by anyone.

The new illustrations live in `src/components/Details.tsx`. Regenerate the city, galaxy and paper textures with `python art/horizon.py`. The additional choreography and responsive styling live in `src/app/refined.css`.

## Run locally

Use Node 22 and npm. In PowerShell, run `npm.cmd ci` for a fresh checkout, then `npm.cmd run dev`. Visit http://127.0.0.1:3000. Dependencies are already installed in the original workspace.

For the static version, run `npm.cmd run build`. Serve the resulting directory at the web root with `python -m http.server 4173 --bind 127.0.0.1 --directory out`. Open http://127.0.0.1:4173/. Opening the HTML directly from disk will break asset paths.

Touch the star to advance the opening at your own pace. The last tap reveals the title. Scroll normally in either direction. The book icon revisits reached chapters and the pause control reduces motion. Progress and choices reset on reload. The wish, envelope and final surprise have their own buttons.

## Editing

- Edit the strings in `src/data/story.json`. Numeric keys identify paragraphs from the supplied draft. Keep the keys unchanged when replacing copy. The array at 2468 contains the full letter. The names list supplies the chapter headings and menu.
- Chapter composition, colour values and scroll cues live in `src/app/page.tsx`. Update ranges there and in `src/components/Memories.tsx` when inserting new paragraphs. The styled greeting and small UI labels are in Intro.tsx and Memories.tsx.
- Adjust the two symbolic characters' skin, hair, clothing and trim colours in `src/config/characters.ts`. Their shapes and poses are in World.tsx and the SVG alternative is in Stage.tsx. They are original figurines created without photographs.
- Adjust device thresholds and pixel density in `src/config/performance.ts`. Motion durations and visual styles are in `src/app/style.css`. Particle drawing is in Sky.tsx and Dust.tsx.
- The WebP artwork in public is ready to use. To regenerate it from the project root, install Pillow and NumPy in a Python environment and run `python art/lake.py` and `python art/field.py`.
- Rebuild and retest after changes.

## Private sharing

Keep this folder, screenshots, test output and exported files private. The text includes personal, financial and medical details. Noindex and nofollow are indexing preferences. **Anyone who can access the URL can read the site unless the host enforces access control.** A secret link, browser password prompt implemented in JavaScript, or hiding the chapter menu cannot protect the downloaded data.

1. Choose a static host with server-side access protection. Set up a private project and enable authentication before uploading personal content. Restrict the audience to the intended viewers.
2. Apply the same policy to production, preview links, alternate domains, origin storage, static files and all paths under /_next/. Disable public previews and shared caching of authenticated content.
3. Use a harmless sample first. In a signed-out private window, verify the homepage, a direct JavaScript chunk URL and a direct asset URL require authentication. Confirm the signed-in experience works.
4. Upload only the contents of out to the protected root over HTTPS. Repeat the checks, including from the recipient's mobile browser, before sharing. A protected link may show a generic sign-in preview in WhatsApp. Revoke access when appropriate.

Pushing a connected production branch triggers Netlify deployment. The export contains all the copy and a recipient can save it.

## Verification

Run `node_modules/.bin/tsc.cmd --noEmit`, `npm.cmd run lint` and `npm.cmd run build`. With the local static server on port 4173 and Chrome installed, run `npm.cmd test` and `node tests/widths.mjs`. These use Playwright. Captures go to screenshots.

The walkthrough exercises the opening, chapter navigation, six lanterns, twelve flowers, hidden flower, butterfly note, secret star, laptop, both scanner responses, six book pages, three names, wish, colour reveal, letter, ending and replay. The second script emulates touch, a low core count, reduced motion and 11:11, checks reverse navigation and measures overflow at 320, 360, 375, 390, 412, 430, 768, 844 and 1440 pixels. Chrome emulation cannot confirm behaviour on physical Android devices or iPhone Safari.

## Scope and limitations

The experience combines one shared 3D stage with SVG, layered CSS, procedural backgrounds and canvas particles. Complex effects such as dissolving stone, computer assembly, page turns, bouquet, tissue and the colour reveal use stylised visual transitions. The golden butterfly is animated SVG. There are no separate custom shader files, skeletal motion capture or physically simulated paper. The illustrated fallback simplifies poses and environments. The opening uses taps for reading pace and the site uses native scrolling. No frame-rate or long-session memory guarantee has been measured. Check the private build on the target phone before sharing.
