"use client";

import { useEffect, useRef } from "react";
import { HeroBackdrop } from "./hero-art";
import s from "./hero.module.css";

/**
 * Follows the pointer with a ring of light and shifts the artwork's layers a
 * little. Only for a mouse or trackpad, and only when motion is welcome.
 */
export function HeroFrame({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = ref.current;
    if (!hero) return;
    const allowed = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const target = { x: 0, y: 0, px: 0, py: 0 };
    const now = { ...target };
    let frame = 0;

    const draw = () => {
      let moving = false;
      for (const key of ["x", "y", "px", "py"] as const) {
        const gap = target[key] - now[key];
        now[key] += gap * (key.length > 1 ? 0.06 : 0.16);
        if (Math.abs(gap) > (key.length > 1 ? 0.002 : 0.3)) moving = true;
      }
      hero.style.setProperty("--x", `${now.x.toFixed(1)}px`);
      hero.style.setProperty("--y", `${now.y.toFixed(1)}px`);
      hero.style.setProperty("--px", now.px.toFixed(3));
      hero.style.setProperty("--py", now.py.toFixed(3));
      frame = moving ? requestAnimationFrame(draw) : 0;
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      if (!allowed.matches || event.pointerType !== "mouse") return;
      const box = hero.getBoundingClientRect();
      target.x = event.clientX - box.left;
      target.y = event.clientY - box.top;
      target.px = (target.x / box.width) * 2 - 1;
      target.py = (target.y / box.height) * 2 - 1;
      if (hero.dataset.lit !== "true") {
        // Appear under the pointer instead of flying in from a corner.
        now.x = target.x;
        now.y = target.y;
        hero.dataset.lit = "true";
      }
      hero.dataset.hot = String(
        Boolean((event.target as Element).closest("a, button")),
      );
      start();
    };
    const leave = () => {
      hero.dataset.lit = "false";
      target.px = 0;
      target.py = 0;
      start();
    };

    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section
      ref={ref}
      id="home"
      aria-label="Introduction"
      className={s.hero}
    >
      <HeroBackdrop />
      <div aria-hidden="true" className={s.halo} />
      {children}
    </section>
  );
}
