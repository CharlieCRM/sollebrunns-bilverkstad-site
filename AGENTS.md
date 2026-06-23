# AGENTS.md - Customer Website (Silverpoint-mönster)

This project is a **customer website** (Silverpoint-mönster). Treat design quality, factual accuracy, and visual QA as first-class constraints.

## Required Skill Order

Before making meaningful design or UI changes, read these skills in this order:

1. `~/.agents/skills/silverpoint-web/SKILL.md` (master)
2. `~/.agents/skills/design-taste-frontend/SKILL.md`
3. `~/.agents/skills/frontend-design/SKILL.md`
4. `~/.agents/skills/landing-page-design/SKILL.md`
5. `~/.agents/skills/visual-qa-web/SKILL.md`

**Alla fem måste vara lästa innan första kodrad.**

## Workflow (obligatoriskt)

1. **Discovery**
   - Läs kundens egen sajt
   - Lista verifierade fakta (siffror, personal, certifieringar)
   - Hämta riktiga assets från officiella källor

2. **Design-QA före kod**
   - Starta dev-servern, verifiera HTTP 200
   - Ta screenshot: `node ~/.openclaw/workspace/scripts/screenshot-url.mjs <url> <slug>`
   - Eller kombinerad: `node ~/.openclaw/workspace/scripts/visual-qa-run.mjs --local ... --reference ... --slug ...`
   - Skriv 10 design-gap i `docs/qa-history/<datum>-<slug>.md`
   - **Vänta på godkännande** om design-QA-runda

3. **Kod**
   - Riktiga assets först, AI-bilder aldrig om riktig finns
   - Inga påhittade fakta
   - Inga placeholder-sektioner
   - Trust-loggor grupperade (max 3 grupper)
   - Kontaktinfo max 2 ggr

4. **Verifiering**
   - `npm run build`, `npx astro check`
   - Ny screenshot, jämför före/efter
   - Kör DoD-checklistan i `docs/DEFINITION_OF_DONE.md`
   - Rapportera kvarvarande gap ärligt

## Dokumentation (läs vid behov)

| Dokument | När |
|---|---|
| `README.md` | Översikt |
| `docs/ARCHITECTURE.md` | Filstruktur, Astro + Tailwind |
| `docs/ASSETS_FACTS_SEO.md` | Asset- och faktakontroll + SEO-kort |
| `docs/COPY_STRATEGY.md` | Headlines, CTA, brödtext-ton |
| `docs/DESIGN_QA.md` | Screenshot-workflow |
| `docs/DEFINITION_OF_DONE.md` | Strikt checklista |
| `docs/LOCAL_SEO.md` | Schema.org, NAP, GMB, on-page |
| `docs/REFERENCE_SITES.md` | Vilka sajter är OK som referens |
| `docs/TRUST_SIGNALS.md` | Trust-hierarki och visuell behandling |

## QA-historik

Spara gap-listor till:

```
docs/qa-history/<datum>-<slug>.md
```

Format:
```
# <datum> — <slug>

## Vad granskades
- URL: ...
- Viewport: desktop / mobil
- Referens: ...

## 10 design-gap
1. ...
2. ...

## Beslut / plan
- ...
```

## Förbjudet

❌ Aldrig AI-bild om riktig asset finns eller kan hämtas
❌ Aldrig påhittade recensioner, personal, garantier, partners
❌ Aldrig placeholder-sektioner som ser trasiga ut
❌ Aldrig disclaimer-box ("Vi visar inga påhittade annonser")
❌ Aldrig samma layoutfamilj i 5+ sektioner
❌ Aldrig "välkommen till" / "världens bästa" / "Sveriges ledande"
❌ Aldrig kontaktinfo 3+ ggr på samma sida
❌ Aldrig "klar" om DoD-checklistan inte är fullständigt kryssad

## Säkerhet

- Aldrig externt utan godkännande
- Aldrig kunddata utan godkännande
- Backup innan destruktiva ändringar
- Trush mot att ta bort svaga sektioner hellre än att shippa dem
