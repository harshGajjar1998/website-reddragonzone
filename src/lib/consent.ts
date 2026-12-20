"use client";

/**
 * The visitor's choice about content from other companies (Google Maps, YouTube, TikTok, Instagram), which can set
 * cookies. Nothing of theirs loads before the visitor allows it, here or on the map or video itself. The site has no
 * analytics or advertising; if that changes, add a category and raise VERSION so everyone is asked again.
 */
import { useSyncExternalStore } from "react";

const KEY = "rdz-consent";
/** Raise when the list of services changes: everyone is asked again. */
const VERSION = 1;
/** Ask again after a year */
const MAX_AGE = 365 * 24 * 3600 * 1000;

export type Service = "Google Maps" | "YouTube" | "TikTok" | "Instagram";

type Consent = {
  /** False on the server and the first render, when the saved choice isn't readable yet */
  ready: boolean;
  /** The visitor has chosen (or their browser did, with Global Privacy Control) */
  decided: boolean;
  /** Maps and videos may load everywhere */
  external: boolean;
  /** "Load this time": allowed until the page is closed */
  once: readonly string[];
  /** The banner was opened again with "Cookie settings" */
  open: boolean;
};

const SERVER: Consent = { ready: false, decided: false, external: false, once: [], open: false };
const listeners = new Set<() => void>();
let state: Consent | null = null;

function saved(): Pick<Consent, "decided" | "external"> {
  try {
    const c = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (c?.v === VERSION && Date.now() - c.at < MAX_AGE) return { decided: true, external: c.external === true };
  } catch {
    // Storage blocked or damaged: ask
  }
  // Global Privacy Control: the browser already said no, so don't ask
  const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
  return { decided: gpc, external: false };
}

function read(): Consent {
  state ??= { ready: true, once: [], open: false, ...saved() };
  return state;
}

function set(next: Partial<Consent>) {
  state = { ...read(), ...next };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  // Keeps other open tabs in step
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) set(saved());
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export const useConsent = () => useSyncExternalStore(subscribe, read, () => SERVER);

/** Saves the visitor's choice and closes the banner. Refusing also ends "load this time". */
export function decide(external: boolean) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: VERSION, external, at: Date.now() }));
  } catch {
    // Storage blocked: the choice holds until the page is closed
  }
  set({ decided: true, external, open: false, ...(external ? {} : { once: [] }) });
}

export const allowOnce = (service: Service) => set({ once: [...read().once, service] });
export const openCookieSettings = () => set({ open: true });
export const closeCookieSettings = () => set({ open: false });
