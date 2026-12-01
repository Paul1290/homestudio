# HomeStudio architecture

Status: design, not an installable release. Upstream: Mastershort/neonplan3d, MIT (retain copyright and license notices). Baseline manifest: 4.0.5.

## Branches
- upstream-base: pristine baseline; advance only to verified upstream commits.
- develop: HomeStudio changes and integration tests.
- main: tested releases only.

## Isolation requirements
Use a staging build rather than indiscriminate global replacement. Audit Python domain, integration directory, manifest, WebSocket commands, services, HTTP view names and routes, panel path, custom element registrations, card resource URLs, storage keys, browser storage, events, Assist files, bundle names and HACS metadata. Disable automatic legacy migration in the derivative; import user-selected backups explicitly and non-destructively. Preserve upstream backup format compatibility where possible. Do not send HomeStudio diagnostics to upstream; audit external requests and disable upstream telemetry in derivative. Preserve paid-content authorization and verify separate asset licenses before distribution. Never copy secrets or personal building data into this public repository.

## Extension architecture
Keep upstream source and extension changes distinguishable. Use a renderer adapter around existing Three.js viewer and building controller. Dashboard Studio stores versioned layouts independently of building data on HA backend. Pages may be scene, widgets-only, or hybrid. Widgets support responsive anchors, layers, transparency, shared theme, global and per-page visibility. Provide bottom dock, sidebars, floating controls and detail panels. Action model supports page navigation, camera presets, overlay visibility, HA service calls subject to HA permissions. Live view and optional Lovelace card consume the same saved layouts. Systems Studio models equipment, ports and connections independently, with HA entity bindings and flow animation. No duplicate geometry per dashboard.

## Release gates
Audit all namespace collisions and external requests; build with upstream Node 24 tooling; run frontend typecheck/tests and backend tests; verify simultaneous NeonPlan and HomeStudio installation, separate storage, explicit import, reload and uninstall safety. Check generated bundle and HACS packaging. Do not publish until verified. Upstream updates enter develop via reviewed merges, with conflict checks and tests before release. Automatic sync is not yet implemented.
