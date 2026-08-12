# 2026-08-12 - go-live-preflight

## Vad granskades

- Mål: teknisk publiceringsberedskap för `https://sollebrunnsbil.se`
- Sidor: `/` och `/tjanster/`
- Referens: kundens tidigare PHP-webbplats på samma domän samt MECA-profilen enligt `SOURCES.md`

## 10 kontroller

1. Canonical-adresser var miljöberoende. De är nu låsta till kundens riktiga domän.
2. En sitemap saknades. Bygget genererar nu `sitemap-index.xml` och `sitemap-0.xml`.
3. `robots.txt` saknades. Den tillåter indexering och anger sitemapens adress.
4. Lokal företagsdata saknades för sökmotorer. `AutoRepair` JSON-LD finns nu på båda sidorna.
5. Delningsmetadata saknades. Open Graph och Twitter metadata finns nu på båda sidorna.
6. Startsidan hade en title som var längre än rekommenderat. Den är förkortad till 49 tecken.
7. Den gamla PHP-sajten har indexerbara `.php`-adresser. De vanliga adresserna omdirigeras permanent till den nya strukturen.
8. Byggets utdata innehåller `.htaccess`, så One.com kan använda omdirigeringarna.
9. `npm run build` och `npm run check` kördes utan fel. Den byggda mappen innehåller båda sidorna och SEO-filerna.
10. Kunduppgifter och hero-bild behålls oförändrade. Öppettider och användningsrätt för hero-bilden ska bekräftas av kunden enligt `SOURCES.md`.

## Kvarvarande externa kontroller

- Öppettiderna kommer från MECA-profilen och bör stämmas av med kunden.
- Hero-bilden har tidigare markerats för kontroll av användningsrätt innan skarp publicering.
- Efter uppladdning ska den publicerade domänen kontrolleras och läggas till i Google Search Console om kunden har åtkomst.
