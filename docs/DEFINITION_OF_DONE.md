# Definition of Done - Customer Website

Detta är en strikt checklista. **Ingen ruta får vara okryssad innan "klar" rapporteras.**

## Förberedelse (Discovery + planering)

- [ ] `silverpoint-web` och 4 sub-skills lästa (`design-taste-frontend`, `frontend-design`, `landing-page-design`, `visual-qa-web`)
- [ ] Kundens egen sajt läst och diskoverad (kontaktinfo, certifieringar, öppettider, personal)
- [ ] Riktiga assets insamlade från officiella källor (logotyper, bilder)
- [ ] **Faktakontroll-checklista** genomgången — alla siffror/namn/certifieringar verifierade
- [ ] Referens-sajt identifierad (om relevant, t.ex. Bilia för bilverkstad)
- [ ] Screenshots tagna: lokal + referens (om någon)
- [ ] 10 design-gap skrivna i `docs/qa-history/<datum>-<slug>.md`
- [ ] Plan godkänd av Charlie (om design-QA-runda)

## Implementation (Kod)

- [ ] Riktiga assets använda (aldrig AI-bild om riktig finns)
- [ ] 0 påhittade fakta, recensioner, personal, garantier, partners
- [ ] 0 placeholder-sektioner (eller borttagna)
- [ ] Footer-loggor grupperade i max 3 grupper (verstad/däck/finansiering)
- [ ] Hero med tydlig H1 + primär CTA i fold
- [ ] Ljussatt hero (inte mörk cinematisk) om lokal sida
- [ ] Kontaktinfo visas max 2 ggr på startsidan
- [ ] Trust-kanaler i ordning: certifiering → öppettider → adress → telefon
- [ ] Sektion-variation (inte 5 sektioner med samma layoutfamilj)
- [ ] Disclaimer-boxar borttagna, ersatta med design
- [ ] Mörka hjältar med "I vårt team"-sektion borttagen om ej verifierad

## SEO

- [ ] Title tag ≤ 60 tecken per sida
- [ ] Meta description ≤ 155 tecken per sida
- [ ] En H1 per sida, max 8 ord
- [ ] JSON-LD schema.org på alla huvudsidor (LocalBusiness + AutoRepair)
- [ ] NAP-konsistens verifierad
- [ ] Bilder har alt-text
- [ ] URL-struktur ren (`/verkstad`, inte `?page=1`)

## Efter kod (Verifiering)

- [ ] `npm run build` — inga ERROR
- [ ] `npx astro check` (om Astro) — 0 errors, 0 warnings
- [ ] Dev-server svarar HTTP 200
- [ ] **Före/efter-screenshot** tagna och jämförda
- [ ] Broken images-rapport: 0 broken
- [ ] Mobil-design testad
- [ ] 10 design-gap uppdaterade med före/efter-status
- [ ] Kvarvarande gap dokumenterade ärligt

## Godkännande

- [ ] Charlie har sett slutresultatet (screenshot, URL, eller live-sida)
- [ ] Charlie har godkänt
- [ ] Eller: kvarvarande gap har prioriterats och kö in i nästa omgång

---

**Definitionen av "klar":** alla rutor ovan är kryssade. Om något inte kan kryssas → det är **inte klart**, det är "på god väg".
