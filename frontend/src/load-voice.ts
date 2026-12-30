// Voice (the microphone probe for now): its bundle loads only when it is asked for.

import type * as VoiceBundle from "./voice/entry.ts";

/** Content hash of the voice bundle, set by the build (see build.mjs). */
declare const __FP3D_VOICE_HASH__: string;

let loading: Promise<typeof VoiceBundle> | undefined;

export function loadVoice(): Promise<typeof VoiceBundle> {
  const url = new URL(`./homestudio-voice.js?v=${__FP3D_VOICE_HASH__}`, new URL(import.meta.url)).href;
  loading ??= (import(/* @vite-ignore */ url) as Promise<typeof VoiceBundle>).catch((err) => {
    loading = undefined;
    throw err;
  });
  return loading;
}

/**
 * Whether the microphone probe was asked for in the address ("?hs3d_mic=1", also after "#"). Remembered for this tab:
 * Home Assistant may drop the parameter when it forwards to a dashboard.
 */
export function micProbeAsked(): boolean {
  try {
    if (/[?&#]hs3d_mic=1\b/.test(location.href)) sessionStorage.setItem("homestudio.mic", "1");
    return sessionStorage.getItem("homestudio.mic") === "1";
  } catch {
    return false;
  }
}

/** Voice control on this device: the microphone button in the 3D view (the card has its option `voice`). */
export function voiceOnHere(): boolean {
  try {
    return localStorage.getItem("homestudio.voice") === "1";
  } catch {
    return false;
  }
}

export function setVoiceHere(on: boolean): void {
  try {
    if (on) localStorage.setItem("homestudio.voice", "1");
    else localStorage.removeItem("homestudio.voice");
  } catch {
    // private mode: nothing remembered
  }
}

/** This device's screen name for Assist and the service `homestudio.ask` ("Küche"); empty: reacts to every sentence. */
export function screenName(): string {
  try {
    return localStorage.getItem("homestudio.screen") ?? "";
  } catch {
    return "";
  }
}

export function setScreenName(name: string): void {
  try {
    if (name.trim()) localStorage.setItem("homestudio.screen", name.trim());
    else localStorage.removeItem("homestudio.screen");
  } catch {
    // private mode: nothing remembered
  }
}

/** The Assist pipeline chosen for this device (null: Home Assistant's preferred one). */
export function voicePipeline(): string | null {
  try {
    return localStorage.getItem("homestudio.voicePipeline");
  } catch {
    return null;
  }
}

export function setVoicePipeline(id: string | null): void {
  try {
    if (id) localStorage.setItem("homestudio.voicePipeline", id);
    else localStorage.removeItem("homestudio.voicePipeline");
  } catch {
    // private mode: nothing remembered
  }
}

/** The Home Assistant area this device hangs in, for sentences without a room ("Licht an"); null: none (as before). */
export function voiceArea(): string | null {
  try {
    return localStorage.getItem("homestudio.voiceArea");
  } catch {
    return null;
  }
}

export function setVoiceArea(id: string | null): void {
  try {
    if (id) localStorage.setItem("homestudio.voiceArea", id);
    else localStorage.removeItem("homestudio.voiceArea");
  } catch {
    // private mode: nothing remembered
  }
}

/** The probe closed: it does not open again in this tab. */
export function micProbeDone(): void {
  try {
    sessionStorage.removeItem("homestudio.mic");
  } catch {
    // private mode
  }
}
