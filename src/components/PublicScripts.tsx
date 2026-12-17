"use client";

import { useEffect } from "react";

export function PublicScripts() {
  useEffect(() => {
    const handleScrollEffects = () => {
      const header = document.getElementById("header");
      if (header) {
        if (window.scrollY > 50) {
          header.classList.add("sticky");
        } else {
          header.classList.remove("sticky");
        }
      }
    };

    handleScrollEffects();
    window.addEventListener("scroll", handleScrollEffects, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollEffects);
  }, []);

  return null;
}
