
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { birthdayContent } from "@/data/birthday";

const closingParticles = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  left: `${8 + ((index * 37) % 84)}%`,
  delay: (index % 8) * 0.25,
  duration: 3 + (index % 4),
  size: index % 3 === 0 ? 5 : 3,
}));

export default function BirthdayLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosed, setIsClosed] = useState(false);

  return (
    <section
      className={`relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-16 text-[#F7EBDD] transition-colors duration-1000 ${
        isClosed ? "bg-[#100D0D]" : "bg-[#722525]"
      }`}
    >
      {/* Background decoration */}
      {!isClosed && (
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <div className="absolute left-[15%] top-[20%] h-40 w-40 rounded-full bg-[#D5B477] blur-[100px]" />
          <div className="absolute bottom-[15%] right-[10%] h-52 w-52 rounded-full bg-[#D5B477] blur-[120px]" />
        </div>
      )}

      <AnimatePresence mode="wait">
        {/* INITIAL ENVELOPE */}
        {!isOpen && !isClosed ? (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 flex w-full max-w-md flex-col items-center text-center"
          >
            <p className="mb-5 text-[10px] tracking-[0.45em] text-[#D5B477]">
              A LITTLE SOMETHING FROM ME
            </p>

            <h2 className="mb-12 font-serif text-4xl italic md:text-5xl">
              One last thing...
            </h2>

            <motion.div
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4 }}
              className="relative mb-12 h-52 w-80 max-w-full"
            >
              <div className="absolute inset-0 rounded-sm border border-[#D5B477]/50 bg-[#E9D5B9] shadow-2xl" />

              <div className="absolute inset-x-0 top-0 z-20 h-0 w-0 border-l-[160px] border-r-[160px] border-t-[110px] border-l-transparent border-r-transparent border-t-[#D5B477]" />

              <div className="absolute left-1/2 top-[48%] z-30 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F7EBDD]/50 bg-[#722525] text-xl text-[#D5B477] shadow-lg">
                ♥
              </div>

              <div className="absolute bottom-4 left-0 right-0 z-30 text-center text-[9px] tracking-[0.35em] text-[#722525]">
                SEALED WITH LOVE
              </div>
            </motion.div>

            <p className="mb-7 max-w-xs text-sm leading-7 text-[#F7EBDD]/75">
              Some things are better said in a letter.
              This one is just for you.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setIsOpen(true)}
              className="border border-[#D5B477] px-9 py-4 text-[10px] tracking-[0.3em] text-[#F7EBDD] transition-colors duration-300 hover:bg-[#D5B477] hover:text-[#722525]"
            >
              OPEN YOUR LETTER →
            </motion.button>
          </motion.div>
        ) : !isClosed ? (
          /* OPEN LETTER */
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-10 w-full max-w-3xl"
          >
            <div className="border border-[#D5B477]/50 bg-[#F4EBDD] px-7 py-12 text-[#39251F] shadow-2xl sm:px-14 sm:py-16 md:px-20">
              <div className="mb-10 text-center">
                <p className="mb-4 text-[9px] tracking-[0.45em] text-[#A17B4B]">
                  NOVEMBER 29 · A LETTER FOR YOU
                </p>

                <div className="mx-auto h-px w-16 bg-[#C4A477]" />
              </div>

              <div className="font-serif text-base leading-9 sm:text-lg sm:leading-10">
                <p className="whitespace-pre-line">
                  {birthdayContent.letter}
                </p>
              </div>

              <div className="mt-12 text-center font-serif text-2xl italic text-[#722525]">
                ♥
              </div>
            </div>

            {/* FINAL BIRTHDAY WISH */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="mx-auto mt-16 max-w-2xl text-center"
            >
              <p className="mb-6 text-[10px] tracking-[0.4em] text-[#D5B477]">
                ONE LAST THING
              </p>

              <h3 className="mb-6 font-serif text-3xl italic leading-relaxed md:text-4xl">
                And if I could make one wish for you...
              </h3>

              <p className="mx-auto max-w-xl text-sm leading-8 text-[#F7EBDD]/80 md:text-base">
                I hope this year brings you everything your heart has been
                working towards all the happiness, success, new experiences, new people,
                new places, new routines and good health. Because no matter how many things you achieve,
                I hope you always have the health and happiness to enjoy every
                bit of it. That's what matters most.
              </p>

              <motion.button
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsClosed(true)}
                className="mt-12 border border-[#D5B477] px-9 py-4 text-[10px] tracking-[0.3em] text-[#F7EBDD] transition-colors duration-300 hover:bg-[#D5B477] hover:text-[#722525]"
              >
                CLOSE THIS LITTLE WORLD ✨
              </motion.button>
            </motion.div>
          </motion.div>
        ) : (
          /* FINAL CLOSING SCENE */
          <motion.div
            key="closing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="relative z-10 flex min-h-[70vh] w-full flex-col items-center justify-center"
          >
            {/* Floating gold particles */}
            {closingParticles.map((particle) => (
              <motion.span
                key={particle.id}
                className="pointer-events-none absolute rounded-full bg-[#E5C58B]"
                style={{
                  left: particle.left,
                  bottom: "5%",
                  width: particle.size,
                  height: particle.size,
                  boxShadow: "0 0 10px rgba(229,197,139,0.8)",
                }}
                initial={{ opacity: 0, y: 0, scale: 0 }}
                animate={{
                  opacity: [0, 0.9, 0.6, 0],
                  y: [0, -100, -250, -420],
                  scale: [0.4, 1, 0.8, 0.2],
                }}
                transition={{
                  duration: particle.duration,
                  delay: particle.delay,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            ))}

            {/* Sealed envelope */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
              className="relative h-52 w-80 max-w-[85vw]"
            >
              <div className="absolute inset-0 rounded-sm border border-[#D5B477]/50 bg-[#E9D5B9] shadow-[0_0_60px_rgba(213,180,119,0.12)]" />

              {/* Envelope flap */}
              <div className="absolute inset-x-0 top-0 z-20 h-0 w-0 border-l-[160px] border-r-[160px] border-t-[110px] border-l-transparent border-r-transparent border-t-[#D5B477]" />

              {/* Wax seal animation */}
              <motion.div
                initial={{ opacity: 0, scale: 0, rotate: -90 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{
                  delay: 1.5,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 150,
                }}
                className="absolute left-0 right-0 top-[48%] z-30 mx-auto -mt-7 flex h-14 w-14 items-center justify-center rounded-full border border-[#F7EBDD]/50 bg-[#722525] text-2xl text-[#D5B477] shadow-[0_0_25px_rgba(213,180,119,0.3)]"
              >
                ♥
              </motion.div>

              <div className="absolute bottom-4 left-0 right-0 z-30 text-center text-[9px] tracking-[0.35em] text-[#722525]">
                SEALED WITH LOVE
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.3, duration: 1.2 }}
              className="mt-12 text-[10px] tracking-[0.4em] text-[#D5B477]"
            >
              WITH ALL MY LOVE ♥
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
