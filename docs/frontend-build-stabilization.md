# HomeStudio frontend build stabilization

## Release safety

The released 0.3.40 integration remains the installable baseline until the
0.3.41 candidate passes the complete browser, build, backend and publication
gates. Historic changes were introduced directly into release bundles;
the maintained implementation now includes the migrated runtime and geometry.

Run `cd frontend && npm run build` to produce candidate bundles in
`frontend/.build/frontend`. The committed integration files are not modified.
CI checks both the original size/old-WebView budgets and byte-for-byte equality
with the committed artifacts. Neither check is bypassed for a release. The
branch is not published to HACS until the remaining gates pass.

## 0.3.41 stability candidate

### Dashboard and editor

- The dashboard editor/panel/card registration is now maintained in
  `frontend/src/dashboard-runtime.js`. It uses the typed layout and palette
  modules rather than duplicating their calculations. The former temporary
  patch bridge was removed: the dashboard runtime is now built with the
  ordinary source build and loaded on demand.
- A page can explicitly use a free layout or the interactive house overview.
  Existing pages without a presentation choice retain their legacy automatic
  behaviour. Moving or resizing a widget switches its page to free layout.
- The editor and preview use fixed logical display profiles (1440×810 PC,
  1280×800 tablet, 390×844 phone), scaled to fit the available editor space.
  Header, navigation, canvas and card positions use the same component tree.
  The live screen uses the saved profile and its actual dimensions; a different
  physical aspect ratio may still look different from these preview presets.
- Navigation can dock on any of the four sides; its buttons can be added,
  reordered, removed, renamed and assigned explicit page, entity detail, local
  HA path, device toggle or scene actions. Backend and client validate the
  action. The only directly toggled domains are light, switch, fan and
  input_boolean; scenes are explicitly selected. No action runs in edit mode.
- Newly created starter pages use Studio Atelier, an assembled house and a
  four-card layout with a distinct phone arrangement. Existing saved house
  styles, perspectives and positions are not migrated or overwritten.
- Browser regressions cover rendering in all docking positions, scaled
  editor/preview parity, free movement and responsive positions, configuration
  and simulation of actions, save/reopen, and starter layout creation.

### Performance and builds

- Browser profiling of the shipped 0.3.40 bundle identified synchronous GPU
  readback during floor-thumbnail generation as a startup bottleneck. The
  candidate defers that work, yields between floors and cancels stale jobs;
  clean mode no longer generates hidden thumbnails. The source and shipped
  bundles contain equivalent targeted changes. Headless software rendering is
  not a reliable physical laptop/tablet speed guarantee.
- Live dashboard layout polling runs every 30 seconds (previously every 5),
  also refreshing on focus and saves. Hidden tabs do not poll.
- The staged source build now loads the optional indoor walking/path-finding
  code separately. The ordinary viewer is **938.9 KiB** (original budget
  940 KiB, previously 948.3 KiB); the optional walk chunk is 18.9 KiB. No
  existing budget was relaxed. The lazy-chunk contract has its own test.
  This split is present in the staged source build, not yet the shipped
  viewer, because the other historic bundle modifications must be migrated.
- Lazy loader filenames now use HomeStudio names. All 18 additional language
  source files are aligned byte-for-byte with the currently shipped language
  files, preserving their existing translations and matching their cache hash.
- The old bundle tests now verify actual content hashes instead of obsolete
  version-only strings; checks for dashboard markup no longer depend on a
  particular minifier-generated variable name.

### Namespace and preview migration

- Runtime WebSocket commands, custom-element names, CSS selectors and local
  storage keys now use the HomeStudio namespace in maintained source. The
  regression test verifies frontend command literals against registered
  backend commands and rejects upstream transport/element names.
- Plan exports now use the same `homestudio` format as the shipped editor;
  the importer accepts both HomeStudio and legacy NeonPlan plan exports.
  The historical backup marker and portable pack extension remain unchanged.
- The standalone demo uses HomeStudio paths directly; browser tests no longer
  need to rewrite the preview at serving time. The Pages workflow copies
  frontend files from the correct integration directory.

### Dashboard support migration

- The weather forecast, embedded native HA card, building widget and
  interactive overview/map are now maintained in `dashboard-support.js` and
  `dashboard-overview.js`. They compile into the on-demand dashboard
  bundle; full byte-for-byte equality verifies the entire shipped build.
- Weather widgets release forecast subscriptions when an entity disappears,
  ignore late callbacks after switching entities, and resubscribe when
  reattached. Native cards now release stale DOM and rebuild on reconnection.
  Browser tests cover these lifecycles plus the existing dashboard editor,
  overview and responsive layout.
- The standalone source build now loads the maintained dashboard via a
  hashed, on-demand 134.1 KiB module. Public panel/editor/card wrappers
  forward Home Assistant properties and config after loading. The regular
  viewer does not request the dashboard module.
- The source card supports overview model events, temporary building
  selection, camera framing, transparent stages and live projected labels.
  The browser regression renders the rebuilt dashboard and house with
  19 rooms; main and viewer remain within the original size budgets.
- Thermal model fields and property composition now preserve local tank/pipe
  positions, rotation, prefixed IDs and resolved cross-building connections.
  Tests check invisible buildings, real 3D pipe lengths and nonmutation.
  The staged 3D renderer now includes the maintained thermal tank, pipe,
  temperature badge, sensor, pump and flow implementation. The thermal code
  and its primitive geometry load separately on demand (23.6 KiB); the
  standard viewer stays under its 940 KiB limit (939.6 KiB). The staged
  browser test exercises live temperature and flow, off and focus modes.
- The existing property-level heat-network editor is now maintained in a
  separate on-demand module (24.6 KiB), with the shared catalogue and
  geometry. It checks the main plan's revision and lock before writing and
  preserves unrelated plan settings. The editor does not load on dashboard
  startup.
- The in-building heat editor now uses the same maintained catalogue, paths
  and information-card form, with an isolated 2D editing mode and 3D focus
  preview. Its pipe route points and storage objects can be moved with a
  transient preview, committed once on release, undone or cancelled without
  affecting the ordinary floor plan. The staged Chromium test verifies
  navigation, point insertion/removal, storage info cards and keyboard safety.
- Underfloor heating again supports spiral and meander circuits, per-circuit
  entities, individual spacing and 2D plan previews. Geometry is cached for
  unchanged rooms, and the on-demand 3D rendering module is 17.5 KiB. Tests
  check rectangular and L-shaped rooms, live heating state and editor controls.
- Corrected an undefined texture-filter reference in the 3D thermal information
  cards and retained the selected building when changing overview display
  settings. The staged dashboard test exercises the actual rebuilt runtime.
- Direct thermal selection now uses the actual visible 3D tank and pipe
  meshes, including wall/roof occlusion. The live detail panel shows linked
  temperature, flow and pump entities and the supply/return temperature
  difference. Binary controls require a confirmation, reject unavailable
  states, and are disabled for read-only cards and replay. The browser test
  uses intercepted Home Assistant calls; it verifies selection, cancellation,
  one confirmed command, read-only protection and closing the panel.
- The staged source build, chunk integrity checks, size budgets and all 789
  frontend unit tests passed. Main: 807.6 KiB; 3D: 939.9 KiB; editor: 1096.5 KiB.
  The preceding candidate also passed the full staged dashboard and overview
  browser tests, including mobile layout and custom palette persistence.

## Final source migration and candidate promotion

- The architecture/dusk contact-shadow canvas and storage-detail
  illustration are maintained source, including live heater state and
  temperature conversion. The 3D viewer retains its previous strict size cap.
- The local editor, property catalogue and 3D renderer now use one connector
  geometry helper. The glass temperature-card layout and temperature/pump
  helpers are shared, with direct regression tests for each historical case.
- Removed the transitional scripts that patched minified dashboard bundles,
  and the unused duplicate thermal runtime. The old release-script assertions
  remain historical references: the active release gates instead run all
  maintained source tests, direct legacy geometry/thermal checks, bundled
  export/hash/roof-light checks and browser tests on the rebuilt candidate.
- Only the stability-v0.3.41 browser workflow can promote generated frontend
  artifacts. It tests the exact source build before copying it, requires
  byte-for-byte equality and an unchanged branch head, and performs an
  ordinary fast-forward commit. It does not publish, merge or create tags.
  The release workflow repeats the build, equality, unit, browser and real
  Home Assistant checks before packaging.

## Before publication

- Confirm the candidate workflow and exact promoted artifacts pass CI.
- Repository HACS validation: enable issues and suitable repository topics
  (repository settings require the owner's access).
- Only publish 0.3.41 after the release checks succeed. The old .40 release
  stays available for rollback.
