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

## Map appearance

Interface appearance also contains a Modern-only Light / Dark theme choice. It
uses tar1090's existing browser-local `darkMode` preference, so panels, toolbars,
settings, detail/mouseover cards, and native aircraft-table palettes follow one
setting. The old Dark Mode checkbox is hidden in Modern to avoid duplicate controls;
Classic keeps the original checkbox and synchronizes with the same preference.
Changing the interface theme does not change the basemap or map dimming.

In Modern, open Display settings from the hamburger menu or sliders control.
Under Interface appearance, use Map appearance to select Standard (OpenStreetMap),
Positron, or Dark. Dim map is an independent checkbox. The floating
comparison panel has been removed. Classic hides the Map appearance section and
retains the upstream layers control. Changing interface appearance preserves the
current basemap, camera, and aircraft selection.

The settings section uses tar1090's existing layers and browser-local map preferences and stays
in sync with the original layers control. No Pi configuration is written. OpenFreeMap
tiles/styles require internet access and retain provider attribution. Aircraft icons
are unchanged.

The pre-comparison review checkpoint is commit `109c873`.
