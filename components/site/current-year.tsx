"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// The page is prerendered, so a year computed on the server stays frozen at build time.
// Hydrate with that year, then switch to the visitor's current one.
export function CurrentYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );
}
