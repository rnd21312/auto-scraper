# Design QA — Code-Drawn Interactive GTA Map

## Evidence

- Visual reference: `C:\Users\pouya\AppData\Local\Temp\codex-clipboard-566f5106-0dfa-43c7-831b-dd0c8bba517e.png`
- Geometry source: Government of Ontario lower- and single-tier municipal boundary service.
- Local geometry: `D:\Github\exchange-tv-wall\auto-scraper\public\data\gta-full-municipalities.geojson`
- Desktop capture: `D:\Github\exchange-tv-wall\auto-scraper\implementation-gta-vector-desktop.png`
- Mobile capture: `D:\Github\exchange-tv-wall\auto-scraper\implementation-gta-vector-mobile.png`
- Side-by-side comparison: `D:\Github\exchange-tv-wall\auto-scraper\design-qa-gta-vector-comparison.png`

## Source-truth comparison

The reference establishes the west-to-east GTA composition, contiguous municipality layout, red/white/black palette, visible borders and direct municipality labels. The implementation follows that hierarchy while replacing the raster entirely with locally rendered SVG paths. The screenshot is not loaded by the component and is not used as a CSS background.

The municipality outlines are intentionally more geographically faithful than the reference schematic because they come from official coordinate geometry. Toronto remains the default dark municipality; the other 24 areas use red fill and white borders. The selected area adds the product lime outline, elevation and shadow.

## Interaction and accessibility checks

- All 25 municipal paths render from one local GeoJSON file.
- Every municipality is a focusable SVG button with `aria-label`, `aria-pressed`, Enter and Space activation.
- Direct path activation of Mississauga updates the selected pill, region, postal areas, dispatch route and quote CTA.
- Labels render in a dedicated top layer so adjacent polygons cannot cover narrow-area names.
- Expanded map mode remains available.
- Mobile stacks the 410 px map before the details inspector without horizontal overflow.
- Reduced-motion mode removes map lift and hover transforms.
- Browser console contains no warnings or errors.
- Type check: passed.
- Production build: passed.

## Visual findings

- Desktop: map topology, labels, boundaries, selected Toronto state and right-side inspector are clear at 1440 px.
- Mobile: the full GTA shape remains readable as one contiguous map; quick service information follows below the map.
- No P0, P1 or P2 issues remain.

## Deliberate differences from the reference

- Reference geography is schematic; implementation uses real municipal coastline and boundary shapes.
- The implementation uses horizontal labels for legibility instead of rotating narrow-region names.
- The implementation adds interaction feedback, a details inspector, keyboard support and responsive behavior.

final result: passed
