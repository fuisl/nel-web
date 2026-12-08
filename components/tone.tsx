"use client";

import { useState, useSyncExternalStore, type MouseEvent } from "react";

// The B&W / colour choice, shared by every page and kept between visits.
const KEY = "nel-tone";
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

function read() {
  try {
    return localStorage.getItem(KEY) === "color";
  } catch {
    return false;
  }
}

function write(color: boolean) {
  try {
    localStorage.setItem(KEY, color ? "color" : "bw");
  } catch {}
  listeners.forEach((l) => l());
}

export function useTone() {
  return useSyncExternalStore(subscribe, read, () => false);
}

const PETALS = ["#d9482b", "#e8902a", "#e9c53f", "#6fa84a", "#2f9a8f", "#3b78c2", "#7b5bb5", "#c64a8a"];

function Flower() {
  return (
    <svg className="flower" viewBox="-12 -12 24 24" width="16" height="16" aria-hidden="true">
      {PETALS.map((fill, i) => <ellipse key={fill} cy="-6" rx="3" ry="5.6" fill={fill} transform={`rotate(${i * 45})`} />)}
      <circle r="2.6" fill="#f2f0ea" />
    </svg>
  );
}

/** The switch, whose knob is the flower; turning colour on blooms out from it. */
export function ToneSwitch() {
  const color = useTone();
  const [bloom, setBloom] = useState<{ key: number; x: number; y: number } | null>(null);

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    if (!color) {
      const knob = e.currentTarget.querySelector(".tone-track")!.getBoundingClientRect();
      setBloom((b) => ({ key: (b?.key ?? 0) + 1, x: knob.right - 8, y: knob.top + knob.height / 2 }));
    }
    write(!color);
  };

  return (
    <>
      <button type="button" role="switch" aria-checked={color} aria-label="Show colour" className="tone" onClick={toggle}>
        <span className="tone-label">{color ? "Color" : "B&W"}</span>
        <span className="tone-track"><Flower /></span>
      </button>
      {bloom && <span key={bloom.key} className="color-bloom" style={{ left: bloom.x, top: bloom.y }} aria-hidden="true" />}
    </>
  );
}
