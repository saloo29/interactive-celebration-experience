
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import BirthdayReasons from "./BirthdayReasons";

const particles = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 53 + 19) % 100}%`,
  delay: (i % 8) * 0.35,
  duration: 5 + (i % 5),
  size: i % 3 === 0 ? 4 : 2,
}));

const birthdayName = "TAYLOR";

const nameSparks = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const distance = 55 + (i % 4) * 18;

  return {
    id: i,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    delay: 2.9 + (i % 6) * 0.08,
  };
});

export default function BirthdayIntro() {
  const [entered, setEntered] = useState(false);
  const [showReasons, setShowReasons] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden">
      <AnimatePresence mode="wait">

        {/* INITIAL INTRO */}
        {!entered ? (
          <motion.section
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 1.2 }}
            className="flex min-h-screen flex-col items-center justify-center bg-[#090909] px-6 text-center"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="mb-10 h-px w-16 bg-[#C9A879]"
            />

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.9 }}
              className="mb-5 text-[10px] tracking-[0.35em] text-[#C9A879]"
            >
              A SURPRISE FOR YOU
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 1.2 }}
              className="max-w-2xl font-serif text-3xl italic leading-relaxed text-[#F4E9DE] sm:text-5xl"
            >
              I've been working on something for you...
            </motion.h1>

            <motion.button
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 2.1 }}
              whileHover={{ scale: 1.06, letterSpacing: "0.35em" }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setEntered(true)}
              className="mt-14 border border-[#A98764] px-9 py-4 text-xs tracking-[0.3em] text-[#F0DDC7] transition-colors duration-500 hover:bg-[#A98764] hover:text-[#090909]"
            >
              ENTER ↗
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 2.8 }}
              className="absolute bottom-8 text-[9px] tracking-[0.3em] text-[#B5A69A]"
            >
              MADE WITH LOVE
            </motion.p>
          </motion.section>

        ) : showReasons ? (

          /* REASONS SECTION */
          <motion.div
            key="reasons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1 }}
          >
            <BirthdayReasons />
          </motion.div>

        ) : (

          /* BIRTHDAY REVEAL */
          <motion.section
            key="reveal"
            initial={{ opacity: 0, backgroundColor: "#090909" }}
            animate={{ opacity: 1, backgroundColor: "#722525" }}
            transition={{ duration: 1.8 }}
            className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-10 text-center"
          >

            {/* FLOATING GOLD PARTICLES */}
            <div className="pointer-events-none absolute inset-0">
              {particles.map((particle) => (
                <motion.span
                  key={particle.id}
                  className="absolute rounded-full bg-[#E4C49B]"
                  style={{
                    left: particle.left,
                    top: particle.top,
                    width: particle.size,
                    height: particle.size,
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{
                    opacity: [0, 0.7, 0.2, 0.7],
                    y: [20, -35, -70],
                  }}
                  transition={{
                    duration: particle.duration,
                    delay: particle.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>

            {/* LITTLE ABHI INTRODUCTION */}
            <motion.div

              transition={{
                delay: 0.5,
                duration: 1.2,
                ease: "easeOut",
              }}
              className="relative z-10 mb-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7"
            >
              {/* PHOTO FRAME */}
              <motion.div
                animate={{
                  y: [0, -3, 0],
                  rotate: [-1, -0, -1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative h-28 w-24 shrink-0 bg-[#F4EBDD] p-2 pb-4 shadow-xl sm:h-36 sm:w-28"
              >
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-[#D65A24]/40 bg-gradient-to-br from-[#722525] via-[#3A1717] to-[#090909] shadow-[0_0_40px_rgba(214,90,36,0.2)]">
                <span className="font-serif text-6xl italic text-[#F4EBDD]">
                  T
                </span>
                <span className="absolute right-5 top-4 text-xl text-[#F0783C]">
                  ✦
                </span>
              </div>
              </motion.div>

              {/* BIRTHDAY MESSAGE */}
              <div className="max-w-[230px] text-center sm:max-w-xs">
                <p className="font-serif text-xl italic leading-snug text-[#F7EBDD] sm:text-2xl">
                  This little one is turning 27!
                </p>

                <p className="mt-3 text-[10px] tracking-[0.12em] text-[#E4C49B] sm:text-xs">
                  Happy birthday to you, Taylor! ♥
                </p>
              </div>
            </motion.div>

            {/* CHAPTER INTRODUCTION */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 1.2 }}
              className="relative z-10 mb-5 text-[10px] tracking-[0.4em] text-[#E4C49B]"
            >
              A NEW CHAPTER BEGINS
            </motion.p>

            {/* WELCOME TO */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 1.5 }}
              className="relative z-10 font-serif text-4xl font-light tracking-wide text-[#F7EBDD] sm:text-6xl"
            >
              WELCOME TO
            </motion.h1>

            {/* AGE REVEAL */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                delay: 2.3,
                duration: 1.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative z-10 my-1"
            >
              <span className="font-serif text-8xl font-light text-[#F7EBDD] sm:text-9xl">
                27
              </span>
            </motion.div>

            {/* NAME + GOLDEN PARTICLE BURST */}
            <div className="relative z-10 mt-3">

              {nameSparks.map((spark) => (
                <motion.span
                  key={spark.id}
                  className="pointer-events-none absolute left-1/2 top-1/2 rounded-full bg-[#E4C49B]"
                  style={{
                    width: spark.id % 3 === 0 ? 4 : 2,
                    height: spark.id % 3 === 0 ? 4 : 2,
                  }}
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    x: spark.x,
                    y: spark.y,
                    scale: [0, 1.5, 0],
                  }}
                  transition={{
                    duration: 1.8,
                    delay: spark.delay,
                    ease: "easeOut",
                  }}
                />
              ))}

              {/* LETTER BY LETTER NAME */}
              <motion.p
                aria-label={birthdayName}
                className="flex justify-center text-sm font-semibold tracking-[0.3em] text-[#E4C49B] sm:text-base sm:tracking-[0.35em]"
              >
                {birthdayName.split("").map((letter, index) => (
                  <motion.span
                    key={index}
                    initial={{
                      opacity: 0,
                      y: 15,
                      filter: "blur(8px)",
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                    }}
                    transition={{
                      delay: 2.9 + index * 0.12,
                      duration: 0.8,
                    }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                ))}
              </motion.p>
            </div>

            {/* GOLD DIVIDER */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 80, opacity: 1 }}
              transition={{ delay: 4.1, duration: 1.2 }}
              className="relative z-10 mt-7 h-px bg-[#D5B18B]"
            />

            {/* FINAL LINE */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 4.7, duration: 1.3 }}
              className="relative z-10 mt-6 font-serif text-lg italic text-[#F0DDC7]"
            >
              The world is yours.
            </motion.p>

            {/* DISCOVER BUTTON */}
            <motion.button
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 5.8, duration: 1.2 }}
              whileHover={{
                scale: 1.05,
                letterSpacing: "0.25em",
              }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowReasons(true)}
              className="relative z-10 mt-9 border border-[#D5B477] px-8 py-4 text-[10px] tracking-[0.2em] text-[#F7EBDD] transition-colors duration-500 hover:bg-[#D5B477] hover:text-[#722525]"
            >
              DISCOVER 27 REASONS ↓
            </motion.button>

          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
