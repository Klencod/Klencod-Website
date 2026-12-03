# Klencod Official Website — Release Actions Update

Responsive static website prototype based on the approved green hybrid direction.

## What's included
- Direct APK installation buttons for Klencod IDE and Klencod Build Engine.
- Separate repository links for both products.
- Release version, build number, channel, release page and APK URL maintained in `data/releases.json`.
- The page includes fallback links and values, so the primary content remains readable if the JSON fetch is unavailable.
- The Build Engine graphic spells out `KLENCOD`; it does not use the ambiguous `KC` abbreviation.
- Muted green remains the only chromatic accent.

## Current release data
- Klencod IDE 2.2.91, Build 8, Stable.
- Klencod Build Engine 0.9.52, Build 62, Beta.

## Preview
Open `index.html` in a browser. For the JSON-driven release details to load reliably, serve the folder through a static web server or GitHub Pages rather than opening it as a `file://` URL. Fallback links and release labels are embedded in the HTML.

## Update releases
Edit `data/releases.json` when publishing a new version. Update the version, build, channel, repository, release page, APK direct-download URL, APK filename and displayed size. No layout or CSS changes are needed.


Build-process showcase artwork is provided as responsive SVG assets in `assets/images/build-process-log.svg` and `assets/images/build-process-log-mobile.svg`.


## Legal pages
- `privacy.html` — Klencod Privacy Policy
- `terms.html` — Klencod Terms of Use

Both pages are linked from the main navigation and site footer.

The legal pages support English, Arabic, Spanish, Portuguese, Simplified Chinese, Hindi, French, and German. Translated legal content is maintained in `assets/js/legal-i18n.js`.
