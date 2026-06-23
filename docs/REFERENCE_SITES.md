# Reference Sites — Vilka sajter är OK som referens

Denna lista hjälper dig välja rätt referens när du designar en kundhemsida. **Citera inte ordagrant, kopiera inte kod, använd som UX/IA-inspiration bara.**

## Bilverkstad / MECA / bilförsäljning

### Primära referenser (tillåtna)

| Sajt | Vad du kan låna | Vad du INTE ska kopiera |
|---|---|---|
| **bilia.se** | Trust-strip, hero-struktur, service-grid, kontakt-upplägg | Företagsnamn, MECA-blå exakt, logotyper |
| **meca.se** | Verkstadscertifierings-presentation | Ordagrant certifieringsnamn |
| **autobutler.se / autobutler.dk** | Boknings-flow, prisindikation | Specifika priser |
| **superdäck.se** | Däck-hotell-förklaring, säsongsbyten | Ordagrant kampanjcopy |
| **wayke.se / car.info / bytbil.com** | Bilsök-filter, specifikations-upplägg | Specifika bilar/annonser |

### Referenser att INTE använda

| Sajt | Varför inte |
|---|---|
| **billig-werkstad-tyckande-sajt.com** | Ofta låg kvalitet, daterad, ger AI-mall-känsla |
| **wpthemes-bilverkstad-tema** | Färdiga teman = generisk WordPressmall-känsla |
| **chatgpt-genererad-verkstads-sajt** | Ökar AI-slop, inte UX |

## Lokala anläggningar (Mönster)

För **en** anläggning (inte kedja), referera hellre:

| Sajt | Vad du kan låna |
|---|---|
| **Lokala MECA-verkstäder** med uppdaterad sajt (hitta via meca.se/hitta-verkstad) | Lokal tonalitet, adress-koppling |
| **Lokala bilhandlare** med egen sajt (inte kedja) | Personlig röst, ägare-foto |
| **Lokala serviceföretag** (frisör, restaurang, etc.) med minimalistisk sajt | Trust-design för solo-anläggning |

## Webbplats-design generellt

### Primära design-referenser (mönster, inte innehåll)

| Sajt | Vad du kan låna |
|---|---|
| **linear.app** | Restraint, navigation, hover-states |
| **vercel.com** | Hero, tekniskt-tydligt, mörkt tema |
| **rivian.com / polestar.com** | Bilar, EV, premium consumer |
| **tesla.com** | Produkt-i-hero, mörk cinematisk |
| **gov.uk** | Tillgänglighet-first, tydlighet |
| **stripe.com** | Dokumentations-stil, tydlighet, gradient-diskret |

### Anti-referenser (undvik)

| Sajt | Vad du INTE ska göra |
|---|---|
| **billiga SaaS-landningssidor** | "Get started free" + 3 utsuddade ansikten + emoji-marquee |
| **agency portfolio** | Rotation-90-text, "Field notes", "Frame XII" |
| **AI-template-sajter** | "Bento grid 6×6" med placeholder-rectangles |
| **500+ employees-företag layouts** | 8 mega-menyer, 4 CTA-storlekar, brödtext med 6 stödpunkter |

## Hur man översätter referens till kundhemsida

1. **Välj max 1-2 primära referenser** (samma bransch).
2. **Välj 1 anti-referens** (vad du INTE vill göra).
3. **Lista 3-5 specifika mönster** du vill applicera (hero, trust-strip, kort, footer).
4. **Lista 3-5 mönster du medvetet väljer bort**.
5. **Skriv ner** i `docs/qa-history/<datum>-references.md` i kundprojektet.

## Förbehåll

* Inget av detta är licens eller copy-paste-tillåtelse. **Respektera upphovsrätt och varumärkesskydd.**
* Referenser kan ändras. Verifiera att referenserna fortfarande är relevanta vid designstart.
* Om kunden har egna designriktlinjer eller varumärkesmanual → följ dem, inte referenserna.
