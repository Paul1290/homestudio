import { test } from "node:test";
import assert from "node:assert/strict";
import { DASHBOARD_PRESETS, dashboardColor, dashboardPalette } from "./dashboard-palette.ts";

test("dashboard palette preserves the six release presets and chooses the correct light/dark scheme", () => {
  for (const [name, background, accent] of DASHBOARD_PRESETS) {
    const style = dashboardPalette(background);
    assert.ok(style.includes("--hs-base:" + background), name);
    assert.ok(style.includes("--hs-accent:" + accent), name);
    assert.ok(style.includes("--hs-scheme:" + (name === "Leinen" ? "light" : "dark")), name);
    assert.equal(style.split(";").length, 19);
  }
});

test("custom dashboard colours are normalised and untrusted style input is rejected", () => {
  assert.equal(dashboardColor("#ABCDEF"), "#abcdef");
  for (const value of [null, undefined, 5, "#fff", "transparent", "#123456;position:fixed"]) {
    assert.equal(dashboardColor(value), null);
    assert.equal(dashboardPalette(value), dashboardPalette("#101827"));
  }
  assert.ok(dashboardPalette("#ffffff").includes("--hs-scheme:light"));
  assert.ok(dashboardPalette("#000000").includes("--hs-scheme:dark"));
  for (const token of dashboardPalette("#1e83a7").split(";")) {
    assert.match(token, /^--hs-[a-z]+:(#[0-9a-f]{6}|light|dark)$/);
  }
});
