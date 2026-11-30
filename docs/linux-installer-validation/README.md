# Isolated Linux installer validation

Validated November 30, 2026 against feature commit
`7cee2a52a2d92a7666b33a707a79d204ee6e5bd6`.

Environment: disposable Debian 12 (bookworm) amd64 container, Node.js v18.20.4,
lighttpd 1.4.69. Official base image:
`debian@sha256:e67eeead736ff7bbe258ef088bff683635c561b1fcfefad0806c1df4ab49ce0e`.
The container used no host mounts, no privileged mode and no production credentials.
Only a loopback web port was published. Decoder inputs were empty test fixtures,
not a connection to a live receiver. Production was not modified.

The README's unmodified `./install.sh test` command completed successfully twice:
an initial interface installation and a reinstall with existing configuration.

| Check | Result |
| --- | --- |
| First installation | Exit 0; [log](install-first.txt) |
| Reinstallation | Exit 0; [log](install-repeat.txt) |
| Existing config.js and upintheair.json | SHA-256 checks unchanged; [log](preservation.txt) |
| lighttpd configuration | `lighttpd -tt` exited 0 after both runs |
| systemd unit files | Generated, enabled offline, and `systemd-analyze verify` exited 0 |
| Installed files and HTTP | All 34 referenced assets/data endpoints returned HTTP 200 |
| Cache hashes | Every cachebust.list entry matched its source MD5 and index reference |
| Database asset | Downloaded upstream revision `f12b50a27c8b4e852ebb08420e127335d50a6557`; ranges.js loaded |
| Linux regression tests | Five passed; [log](node-tests.txt) |
| Installed browser interface | Fresh Classic default, Modern opt-in/persistence, Classic restoration and sidebar controls passed; no console errors |

The HTTP checks included the hashed Modern scripts, CSS and SVG atlas, the original
sprite atlas, native libraries, worker, configuration, decoder-fixture JSON, history
index and database ranges. They were served by the installed lighttpd configuration,
not by the development preview server.

## Prerequisite and runtime scope

The minimal image initially lacked curl. The existing upstream dependency bootstrap
did not install it before using it, so curl was supplied as a test-environment
prerequisite. **No curl/package-install commands were added to the PR, and install.sh
was not modified.** Its Git blob is identical to upstream:
`37e1e7b8bb7e5687ec2ded210a5a57f5d7bb4856`.

The container does not run systemd as PID 1. Unit generation, enablement and static
verification passed, and lighttpd was started directly for the HTTP/browser checks.
An actual systemd boot/service lifecycle and live decoder ingestion were not tested.

## Installed interface

This image shows the isolated installation with an empty decoder fixture. Zero
aircraft and an unavailable message rate are expected; it is not a production view.

![Modern interface installed by the Linux installer](installed-modern.jpg)
