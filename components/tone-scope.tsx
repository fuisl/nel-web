"use client";

import type { ReactNode } from "react";
import { useTone } from "./tone";

/** Prints the photos inside it in black & white unless colour is switched on. */
export function ToneScope({ children }: { children: ReactNode }) {
  const color = useTone();
  return <div className={color ? "site is-color" : "site is-bw"}>{children}</div>;
}
