# Recommended Astro + Tailwind Structure

Use this structure unless the existing project already has a stronger pattern:

```text
src/
  assets/
    images/
    logos/
  components/
    layout/
    sections/
    ui/
  content/
    site.ts
  layouts/
    BaseLayout.astro
  pages/
    index.astro
    kontakt.astro
    tjanster.astro
  styles/
    global.css
public/
  favicons/
  uploads/
docs/
  DESIGN_QA.md
  ASSETS_FACTS_SEO.md
  DEFINITION_OF_DONE.md
```

## Notes

- Put verified text facts in one obvious source file when possible.
- Keep logos/badges curated and grouped by meaning, not dumped into one strip.
- Build sections intentionally: hero, quick actions, proof, services, local trust, CTA, footer.
- Use Tailwind for layout and pacing, but do not let utility convenience produce a generic SaaS look.
