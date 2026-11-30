# Modern production interface

Production URL: http://10.10.2.36/tar1090/

There is no top banner. Open the map toolbar hamburger, then use the Classic / Modern
choice under Interface appearance. Classic retains its native settings gear.
Modern is the default on the Pi; Classic remains available and browser preferences
are remembered. Loopback identifies itself inside settings; production has no review labeling.

Build with `node build-production.mjs db-f12b50a` using an empty generated
`.production-release` directory. Confirm the installed database version first.
The package excludes config.js and the icon review sheet, hashes CSS/JS and the
Modern atlas, and points index.html at the installed database. Overlay onto a copy
of the existing production HTML directory to retain its configuration, database,
version metadata and supporting assets.

November 30 deployment rollback directory:
`/usr/local/share/tar1090/html-before-modern-20261130`

To restore that version, rename the current html directory to a new backup name,
then rename the rollback directory to html. No service restart is needed for static
assets. Keep readsb, tar1090, RabbitMQ publisher and receiver running.

The upstream installer can overwrite this custom interface. Future updates should
merge upstream changes into this branch, rebuild and stage the static release,
then verify the display and end-to-end message reception before promotion.

Sidebar fixes included: a left-facing reopening chevron, accurate control labels,
and a visible Show map button when the table fills the display. Classic retains
its native sidebar controls.

PR review fixes also synchronize the narrow-screen list with the native table
builder and connect appearance controls to the map-ready event rather than a
startup timeout. `cachebust.list` now includes the Modern CSS, scripts and atlas
for both the native installer and production packager. Worker files keep their
original URLs; packages no longer depend on an older deployment supplying them.

Run `node --test tests/production-package.test.mjs` to validate index/worker asset
references, hashed Modern assets, configuration exclusions and clean-build guards.

## Aircraft label release

The approved Modern aircraft labels and track extensions share a medium-weight
system font with white text and a dark outline on all basemaps. Label boxes,
backgrounds and borders are removed. Native text, field visibility, timestamps,
units, warnings and special track-leg colors are retained. Classic restores the
original font and label presentation, including existing track extensions.

The prior production release is retained at
`/usr/local/share/tar1090/html-before-labels-20261130` for rollback.
Run `node --test tests/modern-labels.test.mjs tests/production-package.test.mjs`
before packaging. The label tests cover unchanged text in all native modes,
ATC warnings, missing fields, disabled labels, scaling and Classic restoration.
