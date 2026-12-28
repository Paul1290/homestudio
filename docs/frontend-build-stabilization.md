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
