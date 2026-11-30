# Modern interface preview

Start with `./Start-Preview.ps1`, then open <http://127.0.0.1:5190/?interface=modern>.
Stop with `./Stop-Preview.ps1`. Uses Node's standard library; no installation or build step.

The server binds only to loopback and reads live aircraft, receiver configuration,
history, and database assets from the Pi at 10.10.2.36. It makes GET requests only.
The production Pi installation and the ADS-B publisher/receiver are unchanged.
The Pi must be reachable for live observations; external map tiles require internet.

Classic is the default. The review link initially selects Modern; clicking either
appearance button saves that choice locally and removes the one-time URL override.
Map location, selections, filters, data-source colors, and keyboard shortcuts use
the same upstream application in both appearances. A narrow viewport retains the
upstream map/list switching behavior. The hamburger opens the main menu; sliders
still open display settings. All replacement control icons are original inline SVGs.

The implementation adds `html/modern.css`, `html/modern.js`, and two references in
`html/index.html`. Existing map, aircraft, polling, and receiver code is unchanged.
The top appearance/review bar remains in Classic so switching back is always possible.
Modern overrides are scoped to `.modern-interface`; source-specific table colors
and emergency squawk highlights remain under upstream control.

This checkout is a review prototype on `codex/modern-interface-preview`.
No PR, production installation, or remote push has been performed.

## Map comparison

The on-map Original / Positron / Dark controls use tar1090's existing OpenFreeMap
vector layers. Switching retains the current camera, aircraft selection, and feed.
Positron and Dark turn map dimming off to show the actual provider style; Original
restores the layer and dimming state captured on the first click in that session.
The normal layer selector remains available. Choices use the existing browser-local
map preference; no Pi configuration is written. OpenFreeMap tiles/styles require
internet access and retain the provider's attribution. Aircraft icons are unchanged.

The pre-comparison review checkpoint is commit `109c873`.
