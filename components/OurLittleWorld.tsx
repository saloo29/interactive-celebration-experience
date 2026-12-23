
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { birthdayContent } from "@/data/birthday";
import { useState } from "react";
import BirthdayLetter from "@/components/BirthdayLetter";

const stripCount = 6;

export default function OurLittleWorld() {
  const [showLetter, setShowLetter] = useState(false);

  const gallery = birthdayContent.gallery;

  if (!gallery.length) return null;

  const strips = Array.from({ length: stripCount }, (_, stripIndex) => {
    const photos = Array.from({ length: 8 }, (_, frameIndex) => {
      const photoIndex =
        (stripIndex * 6 + frameIndex) % gallery.length;

      return gallery[photoIndex];
    });

    // Duplicate frames for seamless vertical movement.
    return [...photos, ...photos];
  });

  if (showLetter) {
    return <BirthdayLetter />;
  }

  return (
    <section className="relative min-h-[100dvh] h-[100dvh] w-full overflow-hidden bg-[#090909] text-[#F4EBDD]">
      {/* Film wall */}
      <div className="absolute inset-0 grid grid-cols-3 gap-1 px-1 sm:grid-cols-6">

        {strips.map((strip, stripIndex) => (
          <div
            key={stripIndex}
            className={`relative h-full overflow-hidden bg-[#111111] px-1 ${
              stripIndex >= 3 ? "hidden sm:block" : ""
            }`}
          >
            <motion.div
              animate={{ y: ["0%", "-50%"] }}
              transition={{
                duration: 35 + stripIndex * 7,
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex flex-col gap-2"
            >
              {strip.map((photo, frameIndex) => (
                <motion.div
                  key={`${stripIndex}-${frameIndex}`}
                  className="group relative shrink-0 overflow-hidden bg-[#201512]"
                  style={{ height: "19vh" }}
                >
                  {/* Zoomable image */}
                  <motion.div
                    className="absolute inset-0"
                    whileHover={{ scale: 1.3 }}
                    transition={{
                      duration: 0.6,
                      ease: "easeOut",
                    }}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.caption || `Celebration photograph ${photo.id}`}
                      fill
                      sizes="(max-width: 639px) 33vw, 17vw"
                      className="object-cover"
                    />
                  </motion.div>

                  {/* Film frame details */}
                  <div className="pointer-events-none absolute inset-0 border-x-[3px] border-[#D65A24]/20" />

                  <span className="pointer-events-none absolute bottom-1 left-1 text-[8px] text-[#F0783C]">
                    {String(photo.id).padStart(2, "0")}
                  </span>

                  <span className="pointer-events-none absolute right-1 top-1 text-[6px] tracking-widest text-[#F0783C] [writing-mode:vertical-rl]">
                    35 MM
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>

      {/* Dark cinematic overlay */}
      <div className="pointer-events-none absolute inset-0 bg-black/20" />

      {/* Heading */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">

        <p className="mb-4 text-[8px] tracking-[0.3em] text-[#F0783C] sm:mb-5 sm:text-[10px] sm:tracking-[0.5em]">
          A COLLECTION OF MOMENTS
        </p>

        <h2 className="font-serif text-3xl italic leading-tight text-[#F4EBDD] drop-shadow-lg sm:text-5xl md:text-7xl">
          Moments Worth Keeping.
        </h2>

        <p className="mt-4 text-[8px] tracking-[0.2em] text-[#F4EBDD]/80 sm:mt-5 sm:text-[9px] sm:tracking-[0.35em]">
          · INFINITE POSSIBILITIES ·
        </p>

        <motion.button
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setShowLetter(true)}
          className="pointer-events-auto mt-7 max-w-full border border-[#D65A24] px-5 py-3 text-[9px] tracking-[0.2em] text-[#F4EBDD] transition-colors duration-300 hover:bg-[#D65A24] sm:mt-8 sm:px-8 sm:py-4 sm:text-[10px] sm:tracking-[0.3em]"
        >
          DISCOVER THE NEXT CHAPTER →
        </motion.button>

      </div>
    </section>
  );
}
