"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function AnimationProvider() {
  const path = usePathname();

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const pending = new Set(
      Array.from(document.querySelectorAll<HTMLElement>("main .reveal")).filter(
        (section) => section.getBoundingClientRect().top >= innerHeight,
      ),
    );
    if (!pending.size || !motion.matches) return;

    // Keep sections readable while the optional animation code loads.
    let active = true;
    const tweens = new Set<gsap.core.Tween>();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (target.getBoundingClientRect().top < innerHeight * 0.5) continue;
        void import("gsap").then(({ gsap }) => {
          if (!active || target.getBoundingClientRect().top < innerHeight * 0.5)
            return;
          tweens.add(
            gsap.from(target, {
              y: 10,
              duration: 0.54,
              ease: "power2.out",
              clearProps: "transform",
            }),
          );
        });
      }
    });
    pending.forEach((section) => observer.observe(section));
    function stop() {
      active = false;
      observer.disconnect();
      tweens.forEach((tween) => tween.revert());
      motion.removeEventListener("change", stop);
    }
    motion.addEventListener("change", stop);
    return stop;
  }, [path]);

  useEffect(() => {
    if (path !== "/") return;
    const desktop = matchMedia(
      "(min-width: 961px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let disposed = false;
    let scroll: import("lenis").default | undefined;
    async function sync() {
      scroll?.destroy();
      scroll = undefined;
      if (!desktop.matches) return;
      const { default: Lenis } = await import("lenis");
      if (disposed || !desktop.matches || scroll) return;
      scroll = new Lenis({
        autoRaf: true,
        lerp: 0.2,
        virtualScroll: ({ event, deltaX, deltaY }) =>
          event.type === "wheel" &&
          !event.ctrlKey &&
          !event.shiftKey &&
          Math.abs(deltaY) > Math.abs(deltaX),
        prevent: (node) =>
          node.matches("textarea, select, input, dialog, #rooms"),
      });
    }
    void sync();
    desktop.addEventListener("change", sync);
    return () => {
      disposed = true;
      desktop.removeEventListener("change", sync);
      scroll?.destroy();
    };
  }, [path]);

  return null;
}
