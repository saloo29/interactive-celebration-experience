"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { birthdayContent } from "@/data/birthday";

type IntroScreenProps = {
  onEnter: () => void;
};

const particles = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 53 + 7) % 100}%`,
  delay: `${(index % 7) * -0.8}s`,
  duration: `${7 + (index % 5) * 2}s`,
  size: index % 5 === 0 ? "4px" : "2px",
}));

export default function IntroScreen({ onEnter }: IntroScreenProps) {
  return (
    <main className="intro-screen">
      <div className="grain" aria-hidden="true" />
      <div className="intro-glow intro-glow-one" aria-hidden="true" />
      <div className="intro-glow intro-glow-two" aria-hidden="true" />

      <div className="particle-field" aria-hidden="true">
        {particles.map((particle) => (
          <span
            className="particle"
            key={particle.id}
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
              width: particle.size,
              height: particle.size,
            }}
          />
        ))}
      </div>

      <motion.div
        className="intro-content"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow intro-eyebrow">A LITTLE SOMETHING, JUST FOR YOU</p>
        <span className="intro-ornament" aria-hidden="true">✳</span>
        <h1 className="intro-line">{birthdayContent.introLine}</h1>
        <p className="intro-note">Take a moment. This one's yours.</p>
        <motion.button
          className="enter-button"
          onClick={onEnter}
          whileHover={{ y: -3, scale: 1.025 }}
          whileTap={{ scale: 0.98 }}
          aria-label="Enter your birthday surprise"
        >
          <span>ENTER</span>
          <ArrowDown size={15} strokeWidth={1.5} />
        </motion.button>
      </motion.div>

      <p className="intro-footer">MADE WITH LOVE · EST. 2026</p>
    </main>
  );
}
