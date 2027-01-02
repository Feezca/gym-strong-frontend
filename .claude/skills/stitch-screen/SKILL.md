---
name: stitch-screen
description: Implement a screen from a Stitch design in this Next.js app. Use when the user points to a Stitch export or screenshot in docs/stitch/.
---
1. Look at `docs/stitch/<screen>/screen.png`. Search `code.html` only for exact values (colors, spacing); don't read it whole or paste its markup.
2. Read `app/globals.css` tokens; add missing ones there first.
3. List what already exists in `components/ui` and `components/shared`; reuse it.
4. Build in `features/<domain>/`; keep `page.tsx` thin (fetch + compose).
5. Wire real data if the endpoint exists (see section 5 of the audit). If not, say so and keep the mock in one file.
6. Run `npm run check`.
7. Report in a few lines: files touched, mocks left, anything the design didn't define.
