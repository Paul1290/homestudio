# HomeStudio frontend build stabilization

The 0.3.40 release bundles are currently the installable implementation. The
TypeScript sources still use upstream namespaces and lack several changes
introduced directly in the 0.3.39/0.3.40 bundles (including the dashboard layout).
A source rebuild is NOT a replacement for the released bundles yet.

Run `cd frontend && npm run build` to produce candidate bundles in
`frontend/.build/frontend`. The committed integration files are not modified.
CI still checks both the size/old-WebView budgets and byte-for-byte equality
with the committed artifacts. Neither check may be bypassed to publish a release.

Progress: the 0.3.40 palette calculation now has typed source and regression tests
(`frontend/src/dashboard-palette.ts`). It is not yet wired into a rebuilt dashboard.

Outstanding work:
- Move the released dashboard and editor changes into maintained source files.
- Align runtime WebSocket, component and local-storage namespaces with HomeStudio,
  preserving established backup and model formats where needed.
- Investigate the 3D bundle size (948.3 KiB versus the existing 940 KiB budget).
- Run the shipped dashboard/heat browser tests against the rebuilt candidate before
  replacing the release bundles.

## Local 0.3.41 stability candidate

- Browser profiling of the shipped 0.3.40 bundle identified synchronous GPU
  readback during floor-thumbnail generation as a startup bottleneck. The
  candidate defers that work, yields between floors and cancels stale jobs;
  clean mode no longer generates hidden thumbnails. The source and shipped
  bundles contain equivalent targeted changes. The first-frame timing from
  headless software rendering is not a reliable laptop/tablet speed guarantee.
- The optional Studio Atelier look uses a restrained architectural palette.
- Responsive dashboard layout and navigation action validation now have
  source/backend regression coverage. The live dashboard and editor do not
  yet expose all of those new options.
- Local checks: 780 frontend unit tests, 181 Python tests, type checking and
  the overview/heat browser smoke tests passed. Release remains blocked by
  source/artifact parity and the HACS repository checks.
