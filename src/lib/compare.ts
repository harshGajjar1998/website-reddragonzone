"use client";

import { useSyncExternalStore } from "react";

/** Products selected for comparison, kept in the browser so the choice survives page changes. */
export const COMPARE_MIN = 2;
export const COMPARE_MAX = 3;

const KEY = "rdz-compare";

type CompareState = {
  /** Product ids, see compareId() in data/compare.ts */
  ids: string[];
  /** Page to return to when the comparison is emptied */
  returnTo: string | null;
  /** compareGroup() of the products picked, and its words ("webcams"): only that group can join */
  group?: string;
  groupLabel?: string;
};

const EMPTY: CompareState = { ids: [], returnTo: null };

/**
 * Why a product can't join the comparison (shown on its greyed-out Compare box), or null when it can.
 * A kind from a combined category ("webcams") only shares the table with its own kind; comparisons of
 * other categories work as before.
 */
export const typedGroup = (group?: string) => !!group?.includes("|");

/** True when a product of `group` is another kind than the comparison holds */
export const otherKind = (current: CompareState, group: string) =>
  !!current.ids.length && !!current.group && current.group !== group && (typedGroup(current.group) || typedGroup(group));

export function compareBlock(current: CompareState, id: string, group: string): string | null {
  if (current.ids.includes(id)) return null;
  if (current.ids.length >= COMPARE_MAX) return `You can compare up to ${COMPARE_MAX} products`;
  if (otherKind(current, group)) {
    return typedGroup(current.group) ? `Compare ${current.groupLabel} with ${current.groupLabel}` : "Clear your comparison to compare these";
  }
  return null;
}

const listeners = new Set<() => void>();
let state: CompareState | null = null;

function read(): CompareState {
  if (state) return state;
  try {
    state = { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    state = EMPTY;
  }
  return state!;
}

function write(next: CompareState) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage blocked: the selection still works for this page view
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  // Keeps other open tabs in step
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    state = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export const useCompareState = () => useSyncExternalStore(subscribe, read, () => EMPTY);

/** False on the server and the first client render, when the saved selection isn't readable yet. */
export const useCompareReady = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

/** `group` and `label` come from compareGroup()/compareGroupLabel() in data/gaming.ts */
export function addToCompare(id: string, group?: string, label?: string) {
  const current = read();
  if (current.ids.includes(id) || (group && compareBlock(current, id, group))) return;
  if (current.ids.length >= COMPARE_MAX) return;
  write({ ...current, ids: [...current.ids, id], ...(current.ids.length || !group ? {} : { group, groupLabel: label }) });
}

export function removeFromCompare(id: string) {
  const current = read();
  const ids = current.ids.filter((item) => item !== id);
  write({ ...current, ids, ...(ids.length ? {} : { group: undefined, groupLabel: undefined }) });
}

export function setCompareReturn(returnTo: string) {
  write({ ...read(), returnTo });
}

/** Puts a product in a column (0-based); a column past the end adds it. */
export function setCompareAt(index: number, id: string, group?: string, label?: string) {
  const current = read();
  const ids = current.ids.filter((item) => item !== id);
  if (index < ids.length) ids[index] = id;
  else if (ids.length < COMPARE_MAX) ids.push(id);
  write({ ...current, ids, ...(group ? { group, groupLabel: label } : {}) });
}

export function clearCompare() {
  write({ ...read(), ids: [], group: undefined, groupLabel: undefined });
}
