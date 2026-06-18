"use client";

import { useEffect } from "react";

export const SuppressThreeWarnings = () => {
  useEffect(() => {
    const originalError = console.error.bind(console);
    const originalWarn = console.warn.bind(console);
    
    console.error = (...args: unknown[]) => {
      if (
        typeof args[0] === "string" &&
        (args[0].includes("computeBoundingSphere") ||
         args[0].includes("NaN") ||
         args[0].includes("BufferGeometry") ||
         args[0].includes("THREE."))
      ) {
        return;
      }
      originalError(...args);
    };

    console.warn = (...args: unknown[]) => {
      if (
        typeof args[0] === "string" &&
        (args[0].includes("THREE.") ||
         args[0].includes("WebGL") ||
         args[0].includes("BufferGeometry"))
      ) {
        return;
      }
      originalWarn(...args);
    };
    
    return () => {
      console.error = originalError;
      console.warn = originalWarn;
    };
  }, []);

  return null;
};
