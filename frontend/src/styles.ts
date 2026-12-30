import { css } from "lit";

/** Neon design tokens shared by panel, card and editor. */
export const tokens = css`
  :host {
    --hs3d-bg: #070b14;
    --hs3d-bg2: #0d1424;
    --hs3d-chrome: rgba(14, 21, 38, 0.86);
    --hs3d-chrome-solid: #0f1729;
    --hs3d-line: rgba(120, 170, 255, 0.16);
    --hs3d-text: #e6eefc;
    --hs3d-muted: #8a9bb8;
    --hs3d-accent: #37e0ff;
    --hs3d-accent-text: #041018;
    --hs3d-soft: #5b7cff;
    --hs3d-warm: #ffb547;
    --hs3d-danger: #ff6b8b;
    --hs3d-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
    --hs3d-font: "Figtree", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    --hs3d-title-font: "Bricolage Grotesque", "Figtree", system-ui, sans-serif;
    color-scheme: dark;
    font-family: var(--hs3d-font);
    color: var(--hs3d-text);
  }
`;

/** Segmented buttons, chips and form controls. */
export const controls = css`
  .hs3d-seg {
    display: inline-flex;
    padding: 3px;
    gap: 2px;
    border-radius: 999px;
    background: var(--hs3d-chrome);
    box-shadow: var(--hs3d-shadow);
  }
  .hs3d-seg button,
  .hs3d-chip {
    font: inherit;
    font-weight: 500;
    border: none;
    background: none;
    color: var(--hs3d-muted);
    padding: 7px 13px;
    border-radius: 999px;
    cursor: pointer;
    white-space: nowrap;
    min-height: 34px;
  }
  .hs3d-seg button[aria-pressed="true"],
  .hs3d-chip[aria-pressed="true"] {
    background: var(--hs3d-accent);
    color: var(--hs3d-accent-text);
  }
  .hs3d-seg button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .hs3d-chip {
    background: var(--hs3d-chrome);
    color: var(--hs3d-text);
    box-shadow: var(--hs3d-shadow);
  }
  button:focus-visible,
  input:focus-visible,
  select:focus-visible {
    outline: 2px solid var(--hs3d-accent);
    outline-offset: 2px;
  }
  .hs3d-btn {
    font: inherit;
    font-weight: 600;
    border: 1px solid var(--hs3d-line);
    background: rgba(55, 224, 255, 0.06);
    color: var(--hs3d-text);
    border-radius: 10px;
    padding: 7px 12px;
    cursor: pointer;
    min-height: 34px;
  }
  .hs3d-btn:hover {
    border-color: var(--hs3d-accent);
  }
  .hs3d-btn.hs3d-danger {
    color: var(--hs3d-danger);
  }
  .hs3d-btn.hs3d-primary {
    background: var(--hs3d-accent);
    color: var(--hs3d-accent-text);
    border-color: transparent;
  }
  .hs3d-field {
    display: grid;
    gap: 4px;
    font-size: 12px;
    color: var(--hs3d-muted);
  }
  .hs3d-field input,
  .hs3d-field select {
    font: inherit;
    font-size: 14px;
    color: var(--hs3d-text);
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--hs3d-line);
    border-radius: 8px;
    padding: 7px 9px;
    min-width: 0;
  }
  .hs3d-field input[type="range"] {
    padding: 0;
    accent-color: var(--hs3d-accent);
  }
  /* a colour picker shows its colour as a full swatch, not a line inside the text field's padding */
  .hs3d-field input[type="color"] {
    padding: 3px;
    height: 36px;
    width: 100%;
    cursor: pointer;
  }
  .hs3d-field select option,
  select option {
    /* the opened list keeps the dark look (else light text on the browser's white list) */
    background: var(--hs3d-chrome-solid);
    color: var(--hs3d-text);
  }
  /* the group titles of an opened list (the styles): dark too, else a white bar with light text */
  .hs3d-field select optgroup,
  select optgroup {
    background: var(--hs3d-chrome-solid);
    color: var(--hs3d-accent);
    font-style: normal;
    font-weight: 700;
  }
  /* a list to edit line by line (a module's sentences): ✕ per line, a field to add one */
  .hs3d-lines {
    display: grid;
    gap: 4px;
    font-size: 12px;
    color: var(--hs3d-muted);
  }
  .hs3d-lines-row {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px 4px 4px 9px;
    border: 1px solid var(--hs3d-line);
    border-radius: 8px;
    font-size: 14px;
    color: var(--hs3d-text);
  }
  .hs3d-lines-row span {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .hs3d-lines-row button {
    border: 0;
    background: none;
    color: var(--hs3d-muted);
    font: inherit;
    cursor: pointer;
    padding: 2px 8px;
    border-radius: 6px;
  }
  .hs3d-lines-row button:hover:not(:disabled) {
    color: var(--hs3d-danger);
  }
  .hs3d-lines-add {
    display: flex;
    gap: 6px;
  }
  .hs3d-lines-add input {
    flex: 1;
    min-width: 0;
    font: inherit;
    font-size: 14px;
    color: var(--hs3d-text);
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--hs3d-line);
    border-radius: 8px;
    padding: 7px 9px;
  }
  /* fingers need 40 px */
  @media (pointer: coarse) {
    .hs3d-seg button,
    .hs3d-chip,
    .hs3d-btn {
      min-height: 40px;
    }
  }
`;
