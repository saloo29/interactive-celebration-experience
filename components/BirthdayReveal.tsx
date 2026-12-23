"use client";

import { motion } from "framer-motion";
import { birthdayContent } from "@/data/birthday";

type BirthdayRevealProps = {
  onContinue: () => void;
};

export default function BirthdayReveal({ onContinue }: BirthdayRevealProps) {
  return (
    <main className="reveal-screen">
      <div className="grain" aria-hidden="true" />
      <div className="reveal-orbit reveal-orbit-one" aria-hidden="true" />
      <div className="reveal-orbit reveal-orbit-two" aria-hidden="true" />

      <motion.div
        className="reveal-content"
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">{birthdayContent.revealEyebrow}</p>
        <motion.div
          className="reveal-star"
          initial={{ opacity: 0, rotate: -35, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ delay: 0.45, duration: 1.1 }}
          aria-hidden="true"
        >
          ✳
        </motion.div>
        <h1 className="reveal-title">{birthdayContent.revealTitle}</h1>
        <p className="reveal-name">{birthdayContent.recipientName}</p>
        <p className="reveal-subtitle">{birthdayContent.revealSubtitle}</p>
        <div className="fine-rule" />
        <p className="reveal-edition">THE 27TH EDITION <span>·</span> {birthdayContent.edition}</p>
        <motion.button
          className="text-link"
          onClick={onContinue}
          whileHover={{ letterSpacing: "0.24em" }}
        >
          LET'S BEGIN <span aria-hidden="true">↗</span>
        </motion.button>
      </motion.div>
    </main>
  );
}
