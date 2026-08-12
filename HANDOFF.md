# HANDOFF — Sollebrunns Bilverkstad AB

## Projekt

**Kund:** Sollebrunns Bilverkstad AB  
**Typ:** Kundhemsida (MECA-ansluten bilverkstad)  
**Repo:** `https://github.com/CharlieCRM/sollebrunns-bilverkstad-site`  
**Stack:** Astro 5 + Tailwind CSS + One.com static hosting

---

## Live-status

| | |
|---|---|
| **Live preview** | `https://sollebrunns-bilverkstad-site.pages.dev` |
| **Kundens domän** | `https://sollebrunnsbil.se` |
| **Status** | Färdigbyggd för One.com-publicering |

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

## Publiceringschecklista

- [x] Backup av befintligt One.com-webbutrymme har laddats ner.
- [x] Produktionsbygge innehåller sitemap, robots-regler, strukturerad data och ompekningar från tidigare PHP-sidor.
- [ ] Ladda upp innehållet i release-ZIP:en till webbroten på One.com och ersätt gamla webbplatsfiler.
- [ ] Kontrollera startsida, `/tjanster/`, HTTPS, mobil, telefonlänk, MECA-bokning, karta, sitemap och gamla PHP-adresser efter publicering.
- [ ] Verifiera med kunden att öppettider och användningsrätt för hero-bilden fortfarande stämmer innan skarp publicering.

---

## Viktigt

- Den färdiga statiska webbplatsen ska läggas i domänens webbrotsmapp på One.com.
- Ladda upp innehållet i den byggda `dist/`-mappen, inte källkoden eller hela GitHub-repot.
- Den inkluderade `.htaccess`-filen samlar HTTPS/primärdomän och leder gamla PHP-adresser till motsvarande nya sida.

---

## Tekniska detaljer

- **Build:** `npm run build` → `dist/`
- **Dev:** `npm run dev` → `http://localhost:4321`
- **Framework:** Astro 5.18.2 (static output)
- **Hosting:** One.com (statisk filhosting)
- **Sitemap:** `sitemap-index.xml` och `sitemap-0.xml`, genererade vid build
- **Robots:** `robots.txt` pekar på sitemap-indexet
- **SEO:** canonical URL, Open Graph, Twitter metadata och `AutoRepair` JSON-LD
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
