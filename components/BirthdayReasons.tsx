
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { reasons } from "@/data/birthday";
import BirthdayArchive from "@/components/BirthdayArchive"

export default function BirthdayReasons() {
  const [openedCards, setOpenedCards] = useState<number[]>([]);
  const [shuffledReasons, setShuffledReasons] = useState(reasons);
  const [showArchive, setShowArchive] = useState(false);


  useEffect(() => {
    const shuffled = [...reasons];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    setShuffledReasons(shuffled);
  }, []);

  const allOpened = openedCards.length === reasons.length;

  const handleCardClick = (id: number) => {
    setOpenedCards((current) =>
      current.includes(id) ? current : [...current, id]
    );
  };

  if (showArchive) {
    return <BirthdayArchive />;
  };

  return (
    <section
      id="reasons"
      className="relative min-h-screen overflow-hidden bg-[#722525] px-5 py-20 text-[#F7EBDD] md:px-12"
    >
      {/* Section heading */}
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <p className="mb-4 text-xs tracking-[0.35em] text-[#D5B477]">
          A LITTLE COLLECTION OF MY FAVOURITE THINGS
        </p>

        <h2 className="font-serif text-4xl md:text-6xl">
          27 reasons
          <br />
          <span className="italic text-[#D5B477]">
            why you're my favourite person
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-[#E8D5C6] md:text-base">
          Some things you already know. Some things I might not say enough.
          Tap a card and let me remind you.
        </p>
      </div>

      {/* Progress */}
      <div className="mx-auto mb-12 max-w-md">
        <div className="mb-3 flex items-center justify-between text-xs tracking-widest">
          <span className="text-[#D5B477]">YOUR DISCOVERIES</span>
          <span>
            {openedCards.length} / 27
          </span>
        </div>

        <div className="h-[3px] overflow-hidden rounded-full bg-[#F7EBDD]/20">
          <motion.div
            className="h-full bg-[#D5B477]"
            initial={{ width: 0 }}
            animate={{
              width: `${(openedCards.length / 27) * 100}%`,
            }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      {/* Cards grid */}
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {shuffledReasons.map((reason, index) => {
          const isOpened = openedCards.includes(reason.id);
          const isSpecial = reason.id === 27;
          const isLocked = isSpecial && openedCards.length < 26;

          return (
            <motion.div
              key={reason.id}
              className={`h-64 cursor-pointer [perspective:1000px] sm:h-60 ${
                isLocked ? "cursor-not-allowed opacity-60" : "cursor-pointer"

              }`}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.025,
              }}
              onClick={() => {
                if (!isLocked) handleCardClick(reason.id);
              }}
            >
              <motion.div
                className="relative h-full w-full"
                animate={{ rotateY: isOpened ? 180 : 0 }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                {/* FRONT */}
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center rounded-sm border p-4 text-center shadow-lg ${
                    isSpecial
                      ? "border-[#D5B477] bg-[#4B2020]"
                      : "border-[#D5B477]/50 bg-[#F4EBDD] text-[#722525]"
                  }`}
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <span className="mb-5 text-xs tracking-[0.3em] text-[#B28B55]">
                    {String(reason.id).padStart(2, "0")}
                  </span>

                  <span
                    className={`font-serif text-xl italic ${
                      isSpecial ? "text-[#F7EBDD]" : "text-[#722525]"
                    }`}
                  >
                    {isSpecial ? "A little plot twist..." : reason.teaser}
                  </span>

                  <span className="mt-6 text-[10px] tracking-[0.25em] text-[#B28B55]">
                    {isLocked ? "UNLOCK AFTER 26 ♥" : "TAP TO REVEAL"}
                  </span>
                </div>

                {/* BACK */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center rounded-sm border border-[#D5B477] bg-[#F4EBDD] px-3 py-4 text-center text-[#722525] shadow-lg"
                  style={{
                    transform: "rotateY(180deg)",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <span className="mb-3 text-[9px] tracking-[0.25em] text-[#B28B55]">
                    {reason.category}
                  </span>

                  <p className="font-serif text-sm italic leading-5">
                    {reason.message}
                  </p>

                  <span className="mt-4 text-xs text-[#B28B55]">
                    ♥
                  </span>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Surprise ending */}
      {allOpened && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-20 max-w-2xl border-t border-[#D5B477]/50 pt-12 text-center"
        >
          <p className="mb-4 text-xs tracking-[0.35em] text-[#D5B477]">
            YOU FOUND THEM ALL
          </p>

          <h3 className="font-serif text-3xl italic leading-relaxed md:text-5xl">
            And somehow,
            <br />
            27 reasons still aren't enough.
          </h3>

          <p className="mt-6 text-sm text-[#E8D5C6]">
            Happy 27th birthday, my favourite human. ❤️
          </p>

        <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setShowArchive(true)}
            className="mt-10 border border-[#D5B477] px-8 py-4 text-[10px] tracking-[0.25em] text-[#F7EBDD] transition-colors duration-300 hover:bg-[#D5B477] hover:text-[#722525]"
          >
            RELIVE OUR BIRTHDAYS →
          </motion.button>
        </motion.div>

        
      )}
    </section>
  );
}
