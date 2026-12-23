
"use client";

import { useEffect } from "react";

export default function CursorEffects() {
  useEffect(() => {
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

    if (isTouchDevice) return;

    const createParticle = (
      x: number,
      y: number,
      isBurst = false
    ) => {
      const particle = document.createElement("span");

      particle.className = isBurst
        ? "gold-particle gold-particle-burst"
        : "gold-particle gold-particle-trail";

      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;

      if (isBurst) {
        const angle = Math.random() * Math.PI * 2;
        const distance = 25 + Math.random() * 65;

        particle.style.setProperty(
          "--dx",
          `${Math.cos(angle) * distance}px`
        );

        particle.style.setProperty(
          "--dy",
          `${Math.sin(angle) * distance}px`
        );
      }

      document.body.appendChild(particle);

      particle.addEventListener(
        "animationend",
        () => particle.remove(),
        { once: true }
      );
    };

    let lastTrail = 0;

    const handlePointerMove = (event: PointerEvent) => {
      const now = Date.now();

      if (now - lastTrail < 35) return;

      lastTrail = now;
      createParticle(event.clientX, event.clientY);
    };

    const handleClick = (event: MouseEvent) => {
      for (let i = 0; i < 14; i++) {
        createParticle(event.clientX, event.clientY, true);
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}
