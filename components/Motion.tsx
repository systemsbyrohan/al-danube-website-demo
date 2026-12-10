"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

/**
 * Fades in [data-reveal] elements as they are scrolled to.
 * Content is hidden only once this runs, so it stays visible without JavaScript.
 */
export function Motion() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "in";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
      // Anything already on screen is left alone to avoid a flash.
      if (el.getBoundingClientRect().top < window.innerHeight) {
        if (el.dataset.reveal === "wait") el.dataset.reveal = "in";
        continue;
      }
      el.dataset.reveal = "wait";
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
