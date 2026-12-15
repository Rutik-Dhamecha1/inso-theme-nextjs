"use client";

import { useEffect } from "react";

export function PublicScripts() {
  useEffect(() => {
    const handleScrollEffects = () => {
      // Sticky header
      const header = document.getElementById("header");
      if (header) {
        if (window.scrollY > 50) {
          header.classList.add("sticky");
        } else {
          header.classList.remove("sticky");
        }
      }

      // Section scroll animations (.js-scroll -> .scrolled)
      const scrollElements = document.querySelectorAll(".js-scroll");
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight;

      scrollElements.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top <= viewportHeight) {
          el.classList.add("scrolled");
        } else if (top > viewportHeight) {
          el.classList.remove("scrolled");
        }
      });
    };

    handleScrollEffects();
    window.addEventListener("scroll", handleScrollEffects, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollEffects);
  }, []);

  return null;
}

