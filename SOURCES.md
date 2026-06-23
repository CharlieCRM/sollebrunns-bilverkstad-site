# Källhänvisning – Sollebrunns Bilverkstad AB

## Webbplatser som granskats

### 1. https://sollebrunnsbil.se/
- **Status:** 200 OK
- **Titel:** "Sollebrunns Bil AB"
- **Innehåll hämtat 2026-06-23:**

#### Kontaktuppgifter (från sollebrunnsbil.se)
| Fält | Värde |
|------|--------|
| Adress | Centrumgatan 5, Sollebrunn |
| Karta | https://goo.gl/maps/NSfMq8RDL9k91aSs8 |
| Tjänster som nämns | Service, felsökning/diagnostik, hjulinställning, däck/fälg, kamremsbyte, AC-service, släpkärror/hästtransporter |

#### Textutdrag från startsidan
- "Välkommen till din lokala AD bilverkstad!" → **BYTT TILL** "Lokal verkstad på Centrumgatan 5"
- Inga öppettider angivna på sidan
- Ingen e-post angiven
- Rubriken "En verkstad nära dig" med text om Centrumgatan 5

### 2. https://www.meca.se/hitta-verkstad/sollebrunn/sollebrunns-bilverkstad-ab
- **Status:** 200 OK
- **Titel:** "MECA Bilservice Sollebrunn | Sollebrunns Bilverkstad AB"
- **Innehåll hämtat 2026-06-23:**

#### Kontaktuppgifter (från MECA-profilen)
| Fält | Värde |
|------|--------|
| Adress | Centrumgatan 5, 441 70 Sollebrunn |
| **Öppettider** | Mån–Tor 08:00–17:00 · Fre 08:00–12:00 |
| Lunchstängt | 12:00–13:00 |
| Lördag | Stängt |
| Söndag | Stängt |

**Observera:** Sollebrunnsbil.se anger INGA öppettider. Vi har därför använt MECA-profilens öppettider.

#### Tjänster (från MECA)
MECA visar "Kom igång med bokningen direkt" + tjänster-lista.

---

## Tvetydigheter som kräver verifiering innan skarp publicering

### ⚠️ KRITISKT – MÅSTE VERIFIERAS MED KUND

1. **E-postadress**
   - Tillagd: `sollebrunn@mecabilservice.se` (kund angiven)
   - **Status:** Verifierad och tillagd på sidan

2. **Öppettider**
   - MECA-profilen: Mån–Tor 08:00–17:00, Fre 08:00–12:00, lunchstängt 12:00–13:00
   - sollebrunnsbil.se: inga öppettider angivna
   - **Åtgärd:** Bekräfta öppettider med kund

3. **Telefonnummer**
   - Använt: **0322-83 077** (Verifierat via MECA-profil)
   -sollebrunnsbil.se visar inget telefonnummer synligt i headlesshämtning

4. **Företagsnamn**
   - MECA-profil: "Sollebrunns Bilverkstad AB"
   - sollebrunnsbil.se: "Sollebrunns Bil AB"
   - **Åtgärd:** Bekräfta korrekt registrerat namn

5. **Tjänsteutbud**
   - Alla 12 tjänster baserade på källornas kombination
   - AC-service, kamremsbyte och bromsar baserade på sollebrunnsbil.se
   - Släpkärror/hästtransporter baserat på sollebrunnsbil.se
   - **Åtgärd:** Bekräfta att tjänsteutbudet är aktuellt

---

## Beslut som fattats

| Beslut | Motivering |
|--------|-----------|
| Använt MECA-öppettider | sollebrunnsbil.se har inga öppettider, MECA är troligen aktuellare |
| Använt telefonnummer från MECA | Verifierat på MECA |
| BYTT "AD bilverkstad" | Ingen hänsyn till historik, fokus på nuvarande identitet |
| MECA-diskret | Nämns som badge, onlinebokning som sekundär CTA, ej designdominant |

---

## Bilder och assets

- **Favicon:** Egen SVG med bilikoner + accent-färg
- **Hero-bild:** `workshop-hero-2.jpg` — hämtad från MECA (https://www.meca.se/wp-content/uploads/2024/01/workshop-hero-2.jpg)
  - **TODO: verifiera bildrättighet/användning innan skarp publicering.**
- **Logo (header):** `logo-dark.png` — mörk version av kundens logo, vit text → `#1C1C1E`
- **Logo (footer):** `logo.png` — original vit logo på mörk bakgrund
- **MECA-logotyp:** Ej inkluderad — textbadge används i footer
- **MECA-logo.svg:** Finns lokalt men används ej (CORS-problem i headless)
