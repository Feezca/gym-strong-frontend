---
paths:
  - "app/**/*.tsx"
  - "components/**/*.tsx"
  - "features/**/*.tsx"
---
# UI
- shadcn/ui "new-york"; reuse `components/ui` before creating anything.
- Colors, radii and fonts come from tokens in `app/globals.css` (no `tailwind.config`). No hex values in components.
- No interpolated class names (`col-span-${n}`): Tailwind 4 can't detect them.
- Every data screen has loading, empty and error states.
