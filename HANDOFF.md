# HANDOFF — Sollebrunns Bilverkstad AB

## Projekt

**Kund:** Sollebrunns Bilverkstad AB  
**Typ:** Kundhemsida (MECA-ansluten bilverkstad)  
**Repo:** `https://github.com/CharlieCRM/sollebrunns-bilverkstad-site`  
**Stack:** Astro 5 + Tailwind CSS + Cloudflare Pages

---

## Live-status

| | |
|---|---|
| **Live preview** | `https://sollebrunns-bilverkstad-site.pages.dev` |
| **Föreslagen custom domain** | `https://sollebrunnsbil.silverpoint.se` |
| **Status** | ✅ Färdig för första kundvisning |

---

## Kontaktuppgifter på sidan

| | |
|---|---|
| **Telefon** | `0322-83 077` |
| **E-post** | `sollebrunn@mecabilservice.se` |
| **Adress** | Centrumgatan 5, 441 70 Sollebrunn |
| **Öppettider** | Mån–Tor 08:00–17:00 · Fre 08:00–12:00 |
| **MECA-koppling** | `https://www.meca.se/hitta-verkstad/sollebrunn/sollebrunns-bilverkstad-ab` |

---

## Erbjudande / Prissättning

| Produkt | Pris |
|---------|------|
| Hemsida (engångs) | `4 700 kr exkl. moms` |
| Hosting & service | `299 kr/mån exkl. moms` |

**Ingår i hosting:**
- Drift och teknisk support
- Upp till 12 uppdateringar/ändringar per år
- SSL och säkerhet via Cloudflare

---

## Sidor

- `/` — Startsida (hero, tjänster, om oss, kontakt, karta)
- `/tjanster` — Alla tjänster (Bilservice, Reparationer, Felsökning, Däck, Hjulinställning, AC-service)

---

## Kvar att göra

- [ ] **Custom domain** — aktivera `sollebrunnsbil.silverpoint.se` i Cloudflare Dashboard → Workers & Pages → sollebrunns-bilverkstad-site → Custom domains (CNAME → sollebrunns-bilverkstad-site.pages.dev)
- [ ] **Kundmail** — skicka visningslänk + offert
- [ ] **Verifiering med kund** — bekräfta öppettider, telefon, e-post, eventuella bildjusteringar
- [ ] **Bildrättigheter** — verifiera att `workshop-hero-2.jpg` är fri att använda innan skarp publicering
- [ ] **Eventuella justeringar** — om kunden vill ändra texter, bilder eller priser efter visning

---

## Viktigt

- **Kundens riktiga domän `sollebrunnsbil.se` ska INTE pekas om i detta skede**
- Detta är en Silverpoint-visningslänk under `silverpoint.se`
- Om kunden vill ha egen domän: peka om `sollebrunnsbil.se` → `sollebrunns-bilverkstad-site.pages.dev` efter godkännande

---

## Tekniska detaljer

- **Build:** `npm run build` → `dist/`
- **Dev:** `npm run dev` → `http://localhost:4321`
- **Framework:** Astro 5.18.2 (static output)
- **Hosting:** Cloudflare Pages
- **Assets:** `public/assets/` (logo, hero-bild, MECA-logga, favicon)
- **Assets-paths som används:**
  - `public/assets/logo.png` — header-logo
  - `public/assets/workshop-hero-2.jpg` — hero-bild
  - `public/assets/meca-logo.svg` — MECA-logga (footer)
  - `public/favicon.ico` — favicon

---

## Versionshistorik

| Datum | Hash | Ändring |
|-------|------|---------|
| 2026-06-23 | `53e6600` | Initial proposal site |
