
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { birthdayContent } from "../data/birthday";
import OurLittleWorld from "@/components/OurLittleWorld";

export default function BirthdayArchive() {
  const memories = birthdayContent.memories;
  const [activeIndex, setActiveIndex] = useState(0);
  const [explored, setExplored] = useState<number[]>([]);
  const [showOurLittleWorld, setShowOurLittleWorld] = useState(false);

  const activeMemory = memories[activeIndex];

  const handleMemoryClick = (index: number) => {
    setActiveIndex(index);

    setExplored((previous) =>
      previous.includes(index) ? previous : [...previous, index]
    );
  };

  if (!memories.length) return null;

  if (showOurLittleWorld) {
    return <OurLittleWorld />;
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#722525] px-6 py-24 text-[#F5EBDD]">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full border border-[#E5C58B]" />
        <div className="absolute left-1/2 top-8 h-[440px] w-[440px] -translate-x-1/2 rounded-full border border-[#E5C58B]" />
      </div>

      <div className="relative mx-auto max-w-5xl">
        {/* Section heading */}
        <div className="mb-12 text-center">
          <p className="mb-4 text-xs tracking-[0.4em] text-[#D9B77E]">
            A COLLECTION OF MEMORIES
          </p>

          <h2 className="font-serif text-5xl md:text-5xl">
            Birthdays we've celebrated
          </h2>

          <p className="mt-5 text-sm text-[#E8D5C5]/70">
            Three chapters. Countless little moments.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mb-12">
          {/* Connecting line */}
          <div className="absolute left-0 right-0 top-[10px] h-px bg-[#D9B77E]/30" />

          <div className="relative flex justify-between">
            {memories.map((memory, index) => {
              const isActive = activeIndex === index;
              const isExplored = explored.includes(index);

              return (
                <button
                  key={index}
                  onClick={() => handleMemoryClick(index)}
                  className="group flex flex-col items-center gap-5"
                >
                  <motion.div
                    animate={{
                      scale: isActive ? 1.3 : 1,
                      backgroundColor: isActive
                        ? "#E5C58B"
                        : isExplored
                          ? "#B99566"
                          : "#722525",
                      boxShadow: isActive
                        ? "0 0 0 5px rgba(229,197,139,0.15), 0 0 20px rgba(217,183,126,0.4)"
                        : "0 0 0 0px transparent",
                    }}
                    transition={{ duration: 0.3 }}
                    className="z-10 h-[30px] w-[30px] rounded-full border border-[#D9B77E] shadow-[0_0_20px_rgba(217,183,126,0.15)]"
                  />

                  <div className="text-center">
                    <p
                      className={`text-[10px] tracking-[0.25em] ${
                        isActive
                          ? "text-[#E5C58B]"
                          : "text-[#F5EBDD]/50"
                      }`}
                    >
                      CHAPTER 0{index + 1}
                    </p>

                    <p className="mt-2 font-serif text-lg">
                      {memory.date || `YEAR 0${index + 1}`}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>


    {/* Active memory — vertical film player */}
    <motion.div
      key={activeIndex}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-xl text-center"
    >
      <p className="mb-4 text-xs tracking-[0.3em] text-[#D9B77E]">
        THE MEMORY ARCHIVE
      </p>

      {/* Vertical film frame */}
      <div className="relative mx-auto mt-8 w-full max-w-[300px] bg-[#17110F] p-3 shadow-2xl">
        
        {/* Film perforations */}
        <div className="absolute left-1 top-4 bottom-4 flex flex-col justify-between py-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="h-3 w-2 rounded-[2px] bg-[#D5B477]/70"
            />
          ))}
        </div>

        <div className="absolute right-1 top-4 bottom-4 flex flex-col justify-between py-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="h-3 w-2 rounded-[2px] bg-[#D5B477]/70"
            />
          ))}
        </div>

        {/* Video */}
        <div className="relative aspect-[9/16] overflow-hidden bg-black">
          <video
            key={activeMemory.src}
            src={activeMemory.src}
            controls
            playsInline
            preload="metadata"
            className="h-full w-full object-contain"
          />
        </div>

        {/* Film frame number */}
        <p className="mt-3 text-[9px] tracking-[0.35em] text-[#D5B477]">
          SALMAKES · MEMORY 0{activeIndex + 1}
        </p>
      </div>

      {/* Caption */}
      <p className="mx-auto mt-8 max-w-md text-sm leading-7 text-[#F5EBDD]/70">
        {activeMemory.caption}
      </p>
    </motion.div>


        {/* Progress */}
        <div className="mt-8 text-center">
           <button
              onClick={() => setShowOurLittleWorld(true)}
              className=" border border-[#D9B77E]/60 px-8 py-4 text-xs tracking-[0.25em] text-[#E5C58B] transition-all duration-300 hover:bg-[#D9B77E] hover:text-[#722525]"
            >
              ENTER OUR LITTLE WORLD →
            </button>
        </div>
      </div>
    </section>
  );
}
