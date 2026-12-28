// Dashboard palettes, ported from the released HomeStudio 0.3.40 bundle.
// Keep the dashboard chrome independent of model materials and alert colours.
export const DASHBOARD_PRESETS = [
  ["Ozean", "#101827", "#94e5d1"],
  ["Salbei", "#15251e", "#a7e9ba"],
  ["Graphit", "#191a1d", "#e6e8f0"],
  ["Terrakotta", "#301d1a", "#ffb08a"],
  ["Lavendel", "#241d33", "#d0afff"],
  ["Leinen", "#efeae1", "#874825"],
] as const;

export function dashboardColor(value: unknown): string | null {
  return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value) ? value.toLowerCase() : null;
}

function rgb(color: string): number[] {
  return [1, 3, 5].map((index) => parseInt(color.slice(index, index + 2), 16));
}

function mix(from: string, to: string, fraction: number): string {
  const target = rgb(to);
  return "#" + rgb(from).map((value, index) => Math.round(value + (target[index] - value) * fraction).toString(16).padStart(2, "0")).join("");
}

export function dashboardPalette(input: unknown): string {
  const seed = dashboardColor(input) ?? DASHBOARD_PRESETS[0][1];
  const preset = DASHBOARD_PRESETS.find((p) => p[1] === seed);
  const [r, g, b] = rgb(seed).map((c) => Math.pow((c / 255 + .055) / 1.055, 2.4));
  const light = .2126 * r + .7152 * g + .0722 * b > .28;
  const paper = light ? "#ffffff" : "#06070a";
  const ink = light ? "#1e2024" : "#f6f8fa";
  const bg = preset ? seed : mix(seed, paper, light ? .58 : .56);
  const accent = preset?.[2] ?? mix(seed, light ? "#08080a" : "#ffffff", light ? .62 : .65);
  const tone = (fraction: number): string => mix(bg, ink, fraction);
  const tokens = {
    base: bg, canvas: mix(bg, paper, light ? .18 : .12), panel: light ? mix(bg, paper, .61) : tone(.046),
    raised: light ? mix(bg, paper, .88) : tone(.083), field: light ? tone(.036) : mix(bg, paper, .28),
    fg: ink, soft: tone(.70), label: tone(.81), accent, selected: mix(bg, accent, light ? .13 : .16),
    line: tone(.135), edge: tone(.22), glow: mix(tone(light ? .06 : .122), accent, light ? .035 : .105),
    chrome: light ? mix(bg, paper, .70) : tone(.028), hint: tone(.6), mark: light ? "#ffffff" : "#13211e",
    scheme: light ? "light" : "dark", gold: light ? "#774407" : "#f4d492", heat: light ? "#954426" : "#ffc4a1",
  };
  return Object.entries(tokens).map(([key, value]) => "--hs-" + key + ":" + value).join(";");
}
