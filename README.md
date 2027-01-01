# EIDT Conference Website

A static, data-driven conference website hosted with GitHub Pages.

## Structure

- `index.html` and `pages/`: current EIDT 2027 website.
- `data/site.json`: shared content for the current edition.
- `data/archive/`: historical content data, one JSON file per edition.
- `archive/eidt-2025/` and `archive/eidt-2026/`: standalone archive microsites. Each edition has its own navigation, visual identity, content and assets.
- `assets/css/`: shared and archive-specific stylesheets.
- `assets/js/`: current-site renderer and archive renderer.
- `assets/images/eidt-2027/`: current edition artwork.
- `assets/images/speakers/`: speaker portraits uploaded without file extensions; filenames are preserved until their formats are confirmed.
- `assets/logos/`: reusable institutional logos.
- Historical edition assets are stored in their respective year folders.

## Historical archives

EIDT 2025 and EIDT 2026 are self-contained within this repository and do not redirect visitors to the former conference website. Their section navigation remains visible while scrolling on desktop and becomes a horizontal sticky navigation on smaller screens.

## Visitor counter

The compact Flag Counter widget is shared by the current website and both historical archives.

## Editing content

Update the relevant JSON file rather than generated page markup:
- Current edition: `data/site.json`
- EIDT 2025: `data/archive/eidt-2025.json`
- EIDT 2026: `data/archive/eidt-2026.json`

The site uses plain HTML, CSS, and JavaScript; no build step is required.
