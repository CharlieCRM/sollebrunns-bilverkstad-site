# Trust Signals — Hur och var

Riktlinjer för trovärdighetssignaler på kundhemsidor (Silverpoint-mönster).

## Hierarki (vad som syns starkast)

Trust-signaler har en tydlig hierarki. **Överst = starkast**, **längst ner = svagast**.

| Prio | Signal | Plats | Format |
|---|---|---|---|
| 1 | **Verifierade certifieringar** (MECA, Godkänd Bilverkstad, El-/Hybrid) | Hero trust-strip + Footer | Logotyp med alt-text |
| 2 | **Öppettider** | Hero meta-strip + Footer + Anläggning | Mono-typsnitt, tydlig |
| 3 | **Adress** | Header (länk till karta) + Anläggning + Footer | Text + kartlänk |
| 4 | **Telefon** | Header (alltid synlig) + Anläggning + Footer | Klickbar `tel:`-länk |
| 5 | **E-post** | Footer (aldrig i hero) | Klickbar `mailto:`-länk |
| 6 | **Personalnamn** (om verifierat) | "Om oss" eller kontakt | Foto + namn + roll |
| 7 | **Recensioner/omdömen** | Aldrig påhittade — bara verifierade | Citat + attribution |
| 8 | **Branschtillhörighet** (Branschorganisationer, branschregister) | Footer | Liten logotyp + länk |
| 9 | **Press/media** (om någon) | Footer eller separat sida | Logotyp + länk till artikel |
| 10 | **Erbjudanden** | Kampanj-sektion, aldrig i hero | Tydlig CTA, villkor synliga |

## Aldrig-påhittat-policy

❌ **Påhittade recensioner** — "5/5 av 200 kunder" om inte verifierat
❌ **Påhittade personal** — "Träffa vårt team" med fejkade ansikten
❌ **Påhittade garantier** — "10 års garanti" om inte verifierat
❌ **Påhittade samarbeten** — Logotyper för företag som inte är partners
❌ **Påhittade pressklipp** — "Syntes i Aftonbladet" om inte verifierat
❌ **Påhittade siffror** — "1000+ bilar servade" om inte verifierat

**Om du inte har verifierat det, använd det inte.** Tomt utrymme är bättre än fejk.

## Visuell behandling

### Certifieringslogotyper

**Grupperade** (per designtaste §4.7 och silverpoint-web §C):

```
VERKSTAD & CERTIFIERING   DÄCK                FINANSIERING
[MECA] [Godkänd] [Elhybrid]   [Superdäck]         [Wasa Kredit]
```

**Aldrig:**
* En enda lång rad med 5-6 logotyper
* Olika höjder på samma rad
* Logotyper med vit bakgrund på mörk bakgrund (ser "utklippta" ut)
* Bildtextning ("Certifierad av MECA") under logotypen (säger det redan)

### Telefon

**Största synlighet** i header. Alltid klickbar. Större font än övrig nav-text.

```
[Header]
  Logo                    Nav                📞 019-123130  [Boka]
```

### Adress + karta

* Aldrig enbart text utan karta
* Aldrig enbart karta utan adress-text
* Alltid CTA: "Visa vägbeskrivning" → Google Maps-directions

## Trust-signal-checklista per sida

### Startsida

* [ ] Telefon i header (klickbar)
* [ ] Certifieringar i hero trust-strip
* [ ] Öppettider, adress, telefon i anläggningssektion
* [ ] Footer-loggor grupperade (max 3 grupper)

### Verkstadssida

* [ ] Certifieringar (MECA, Godkänd, Elhybrid)
* [ ] Lista över tjänster med priser (om verifierat)
* [ ] Boka-knapp prominent
* [ ] Telefon för den som inte vill boka online

### Bilsida

* [ ] "Vi visar inga påhittade annonser" disclaimer (om ingen inventory-feed)
* [ ] Länk till Blocket/Bytbil med `sponsored` rel
* [ ] Tydlig "Kontakta för mer info"
* [ ] Telefon

### Kontaktsida

* [ ] Fullständig kontaktinfo
* [ ] Karta (Google Maps embed eller modulär "Visa vägbeskrivning")
* [ ] Öppettider tydligt
* [ ] Kontaktformulär (om valt) med minimalt antal fält
* [ ] Telefon **allra störst** (om kund hellre ringer)

## Vanliga misstag

| ❌ Misstag | ✅ Rätt |
|---|---|
| 5 trust-logotyper i en rad | 3 grupper, max 3 per grupp |
| Telefon liten i footer | Telefon stor i header + footer |
| Adress utan karta | Adress + karta + vägbeskrivning-CTA |
| "1000+ kunder" utan källa | Ta bort eller verifiera |
| "Sveriges bästa" | Konkret trovärdighet istället (år, certifieringar) |
| Logotyper i olika storlekar | Jämn höjd (32-40px) |
| Trust-rad under hero (Bilia-mönster) | Trust-rad INNE i hero, liten, diskret |
| Disclaimer-box ("Inga påhittade annonser") | Designa bort med sökmodul istället |
