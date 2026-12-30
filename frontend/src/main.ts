// Main bundle: sidebar panel, dashboard card and editor. three.js is loaded separately on demand.

import "./polyfills.ts";
import { registerFonts } from "./fonts.ts";
import "./panel.ts";
import "./card.ts";
import "./load-dashboard.ts";
import { micProbeAsked } from "./load-voice.ts";
import * as i18n from "./i18n.ts";

// Own namespace: HomeStudio and NeonPlan can be installed together.
(globalThis as { __homeStudioI18n?: typeof i18n }).__homeStudioI18n = i18n;

registerFonts();
// note "?hs3d_mic=1" before Home Assistant forwards the address to a dashboard and drops it
micProbeAsked();
