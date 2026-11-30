# Modern interface preview

## Aircraft label review

The reviewed aircraft-label changes add Modern aircraft map
labels and track extensions with a medium-weight system font and clearer line
spacing. White text and a dark outline remain consistent across interface themes
and basemaps. There are no label boxes, backgrounds or borders.
The native label formatter and visibility rules remain in use, so all enabled
fields, routes, units, arrows, missing-value indicators and ATC warnings are kept.
This does not introduce decluttering or hide overlapping labels in busy traffic.

Review at <http://127.0.0.1:5190/?interface=modern&enableLabels&extendedLabels=2>.
Theme remains independent of the basemap. Classic restores the original label
font, fill, outline, background, padding and offsets. Track extensions use the
same Modern font, retaining native timestamps, speed/altitude fields and special
start/end leg colors. Switching interface rebuilds existing track labels too.
The approved label styling is included in the production release and draft PR.

Validation: `node --test tests/modern-labels.test.mjs tests/production-package.test.mjs`.
Checks compare native and Modern label text across the four label modes, ATC
warnings, missing fields and disabled labels; box-free styling, scaling and
Classic restoration are also covered. Browser review covered both themes,
Positron/Dark basemaps, Classic switching and both aircraft renderers, without
console errors. The revised aircraft and extension labels were also checked
together on light and dark maps, including Classic restoration.

Start with `./Start-Preview.ps1`, then open <http://127.0.0.1:5190/?interface=modern>.
Stop with `./Stop-Preview.ps1`. Uses Node's standard library; no installation or build step.

The server binds only to loopback and reads live aircraft, receiver configuration,
history, and database assets from the Pi at 10.10.2.36. It makes GET requests only.
The local server does not write to the Pi. The reviewed interface has now been
promoted separately to production; see PRODUCTION.md for deployment and rollback.
The Pi must be reachable for live observations; external map tiles require internet.

Classic is the loopback default; Modern is the production default. The review link initially selects Modern; clicking either
appearance button saves that choice locally and removes the one-time URL override.
Map location, selections, filters, data-source colors, and keyboard shortcuts use
the same upstream application in both appearances. A narrow viewport retains the
upstream map/list switching behavior. The hamburger opens the main menu; sliders
still open display settings. All replacement control icons are original inline SVGs.

The implementation adds `html/modern.css`, `html/modern.js`, and two references in
`html/index.html`. The aircraft table adds presentation metadata in `html/script.js`;
existing map, aircraft, polling, sorting, and receiver behavior is retained.
The top banner has been removed. The Classic / Modern switch is inside Interface
appearance, accessed from the Modern toolbar hamburger or the native Classic gear.
Modern overrides are scoped to `.modern-interface`; source-specific table colors
and emergency squawk highlights remain under upstream control.

This checkout is on `codex/modern-interface-preview`. The reviewed build has been
installed on the Pi. No PR or remote push has been performed.

## Map appearance

Interface appearance also contains a Modern-only Light / Dark theme choice. It
uses tar1090's existing browser-local `darkMode` preference, so panels, toolbars,
settings, detail/mouseover cards, and native aircraft-table palettes follow one
setting. The old Dark Mode checkbox is hidden in Modern to avoid duplicate controls;
Classic keeps the original checkbox and synchronizes with the same preference.
Changing the interface theme does not change the basemap or map dimming.

In Modern, open Display settings from the toolbar hamburger.
Under Interface appearance, use Map appearance to select Standard (OpenStreetMap),
Positron, or Dark. Dim map is an independent checkbox. The floating
comparison panel has been removed. Classic hides the Map appearance section and
retains the upstream layers control. Changing interface appearance preserves the
current basemap, camera, and aircraft selection.

The settings section uses tar1090's existing layers and browser-local map preferences and stays
in sync with the original layers control. No Pi configuration is written. OpenFreeMap
tiles/styles require internet access and retain provider attribution.

The pre-comparison review checkpoint is commit `109c873`.

## Modern aircraft table

Source colors retain their meaning (including Mode-S purple and MLAT tan), with
subtle alternating tints and source-colored leading edges. Selection adds a stronger
tint and an outline; hover uses a thinner outline. Native special-squawk backgrounds
take precedence over row tinting, including selected emergency rows. Light/Dark
uses the existing native source palettes. All enabled columns and original cell
values remain present, with numeric alignment, sort-direction cues, and a visual
dash for empty cells (valid zeros remain unchanged). Horizontal scrolling and the
existing column controls remain available. Classic uses the original styling.

Verified live sorting in both directions, all enabled column/cell counts, selection
in both themes, and no browser console errors. A separate temporary synthetic CSS
sample verified purple/tan distinctions, selection, red 7500/7600/7700 overrides in
both themes, and unchanged Classic row colors. The sample was removed afterward;
no live observations were injected or changed.

## Modern aircraft symbols

Modern overrides 21 upstream shape entries with original vector silhouettes for
common airliners, regional and business jets, light aircraft, turboprops and
helicopters. Specialist symbols retain their upstream artwork. Native type
mapping, dimensions, heading, altitude colors, selection and tracking stay in use.
Classic selects the original PNG atlas and original SVG paths.

The WebGL renderer uses one static 1376 x 516 SVG atlas (about 118 KB), with the
untouched specialist slots embedded from the original PNG. No new runtime
dependencies or per-aircraft image requests are added. The non-WebGL renderer
uses the same new paths through tar1090's existing SVG cache.

Run `node build-modern-aircraft.mjs` from this directory after editing
`html/modern-aircraft.js`. The builder checks upstream slot IDs/dimensions and
generates the atlas plus `/aircraft-icons-preview.html`, a side-by-side review
sheet. Browser checks covered Modern/Classic switching, both renderers and live
aircraft selection. This is local preview work; no production files are deployed.
