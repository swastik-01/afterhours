"use client";

import { useSyncExternalStore } from "react";

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
}

let cachedWebGL: boolean | null = null;

function subscribeNoop() {
  return () => {};
}

function getWebGLSnapshot(): boolean {
  if (cachedWebGL !== null) return cachedWebGL;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
    cachedWebGL = Boolean(gl);
    if (gl && "getExtension" in gl) {
      const loseCtx = gl.getExtension("WEBGL_lose_context");
      loseCtx?.loseContext();
    }
  } catch {
    cachedWebGL = false;
  }
  return cachedWebGL;
}

export function useWebGLSupport(): boolean {
  return useSyncExternalStore(subscribeNoop, getWebGLSnapshot, () => true);
}
