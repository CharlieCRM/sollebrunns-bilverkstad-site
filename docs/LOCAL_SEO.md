# Local SEO — Kundhemsidor

Riktlinjer för lokal synlighet (Google Business Profile, schema.org, NAP-konsistens).

## NAP-konsistens (Name, Address, Phone)

**Samma NAP överallt** — webbplats, Google Business, sociala medier, Blocket, Eniro, Hitta.se.

```
Namn:   Billagret i Örebro AB
Adress: Singelvägen 8, 702 36 Örebro
Tel:    019-123130
Webb:   billagret.se
Email:  info@billagret.net (om verifierat)
```

### Vanliga misstag

| ❌ Fel | ✅ Rätt | Orsak |
|---|---|---|
| "Singelv. 8" | "Singelvägen 8" | Google matchar inte förkortningar |
| "019-12 31 30" | "019-123130" | Mellanslag kan splittra siffror |
| "info@billagret.se" | "info@billagret.net" | Om det är verifierat .net — annars ta bort email |
| "Örebro" | "702 36 Örebro" | Postnummer + ort är starkare signal |

## Schema.org (JSON-LD)

Lägg till i `<head>` på alla sidor. Minimikrav för **lokalt företag + bilverkstad + bilhandlare**:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutoRepair",
      "@id": "https://billagret.se/#autorepair",
      "name": "Billagret i Örebro AB",
      "image": "https://billagret.se/images/source/billagret-meca-workshop-real.jpg",
      "telephone": "+4619123130",
      "email": "info@billagret.net",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Singelvägen 8",
        "postalCode": "702 36",
        "addressLocality": "Örebro",
        "addressCountry": "SE"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 59.2753,
        "longitude": 15.2134
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
          "opens": "07:00",
          "closes": "16:00"
        }
      ],
      "url": "https://billagret.se",
      "priceRange": "$$"
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://billagret.se/#business",
      "name": "Billagret i Örebro AB",
      "parentOrganization": { "@id": "https://billagret.se/#autorepair" }
    }
  ]
}
```

### Verifiering

Testa alltid JSON-LD med:
- https://validator.schema.org/
- Google Rich Results Test: https://search.google.com/test/rich-results

## Google Business Profile (GMB)

| Fält | Värde |
|---|---|
| Företagsnamn | Billagret i Örebro AB |
| Primär kategori | Bilverkstad (Auto Repair Shop) |
| Sekundära kategorier | Däckverkstad, Bilhandlare, Service för elbilar |
| Adress | Singelvägen 8, 702 36 Örebro |
| Telefon | 019-123130 |
| Webbplats | billagret.se |
| Öppettider | Mån-Fre 07:00–16:00 |
| Beskrivning | Kort, max 750 tecken, nyckelord i första meningen |

## On-page SEO (per sida)

### Title (max 60 tecken)

| Sida | Title |
|---|---|
| Startsida | `Billagret i Örebro AB — MECA-verkstad & bilförsäljning` |
| Verkstad | `Verkstad & service i Örebro \| Billagret` |
| Däck | `Däckhotell & däckbyte i Örebro \| Billagret` |
| Kontakt | `Kontakt & vägbeskrivning \| Billagret i Örebro` |

### Meta description (max 155 tecken)

Formel: `[Vad] + [var] + [differentierare] + [CTA]`

Exempel:
> "Bilverkstad, däckhotell och begagnade bilar i Örebro. MECA-certifierad. Boka verkstadstid online eller ring 019-123130."

### H1 (per sida)

**En** H1, max 8 ord, inkluderar lokal + värde:
- "MECA-verkstad och bilar i Örebro"
- "Däckhotell och däckbyte i Örebro"
- "Kontakta Billagret i Örebro"

### URL-struktur

| Sida | URL |
|---|---|
| Startsida | `/` |
| Verkstad | `/verkstad` |
| Däck | `/tjanster/dack` |
| Bilar | `/bilar` |
| Kontakt | `/kontakt` |

Inga query strings, inga versaler, inga svenska tecken i URL:er om möjligt (`tjanster` istället för `tjänster`).

## Intern länkning

* Varje undersida länkar tillbaka till startsidan + minst 2 andra relevanta sidor
* Footer-länkar till alla huvudsidor
* Kontaktinfo alltid länkad med `tel:` och `mailto:`

## Bilder

* **Alt-text** alltid (aldrig tom, aldrig bara filnamn)
  - ❌ "bild1.jpg"
  - ✅ "Mekaniker som servar bil på lyft i MECA-verkstad"
* **Filnamn** beskrivande:
  - ❌ "IMG_5829.jpg"
  - ✅ "billagret-meca-workshop-real.jpg"
* **Storlek** rätt dimension (hero 1920×1080, kort 800×600)
* **Format** WebP eller AVIF om möjligt, JPEG fallback
* **Lazy-load** under fold

## Lokala kataloger (off-page)

Registrera kundhemsidan i:

* Google Business Profile
* Hitta.se
* Eniro (numera Hitta)
* 118100
* Allabolag
* Lokala MECA-katalogen (om tillämpligt)
* Branschorganisationer (MECA, SFVF, etc. om kund är medlem)

**Viktigt:** NAP måste vara **exakt likadan** i alla kataloger. Inte ens skiljetecken får variera.
