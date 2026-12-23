
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BIRTHDAY_DATE = new Date("2026-11-29T00:00:00+05:30").getTime();

const messages = [
  "Someone's getting older. Can't wait to bully you about it. 🤭",
  "27? Wow. Such an adult. Very responsible. Allegedly.",
  "Just a reminder that you're my favourite human.",
  "Your birthday is coming. Act surprised when I spoil you. 🎁",
  "Are you exicted for your birthday Taylor?",
  "Getting older is mandatory. Growing up is optional. 😌",
  "Three birthdays down, and a lifetime more to go. Excited to celebrate your fourth one together? ❤️",
  "Are you enjoying this birthday countdown baby? ❤️",
  "Sure, you're getting older. But don't forget who's got the brain cells between us. 😌",
  "Are you looking forward to your birthday gift Taylor? 🎁"
];

const decorations = [
  { emoji: "✳", top: "12%", left: "9%", delay: 0 },
  { emoji: "♡", top: "24%", right: "10%", delay: 0.5 },
  { emoji: "✦", top: "68%", left: "12%", delay: 1 },
  { emoji: "★", top: "76%", right: "12%", delay: 1.5 },
  { emoji: "✿", top: "45%", left: "5%", delay: 0.8 },
  { emoji: "✧", top: "52%", right: "6%", delay: 1.2 },
];

export default function CountdownPage() {
  type PreviewMode = "live" | "before" | "after";

  const [remaining, setRemaining] = useState<number | null>(null);
  const [messageIndex, setMessageIndex] = useState(0);
  const [showSurprise, setShowSurprise] = useState(false);
  const [previewMode, setPreviewMode] = useState<PreviewMode>("live");

  useEffect(() => {
    const updateCountdown = () => {
      setRemaining(Math.max(0, BIRTHDAY_DATE - Date.now()));
    };

    updateCountdown();

    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preview = params.get("preview");

    if (preview === "before" || preview === "after") {
      setPreviewMode(preview);
    }
  }, []);

  const previewRemaining =
  (((12 * 24 + 8) * 60 + 34) * 60 + 56) * 1000;

  const displayRemaining =
    previewMode === "before" ? previewRemaining : remaining;

  const days =
    displayRemaining === null
      ? "--"
      : Math.floor(displayRemaining / (1000 * 60 * 60 * 24));

  const hours =
    displayRemaining === null
      ? "--"
      : Math.floor((displayRemaining / (1000 * 60 * 60)) % 24);

  const minutes =
    displayRemaining === null
      ? "--"
      : Math.floor((displayRemaining / (1000 * 60)) % 60);

  const seconds =
    displayRemaining === null
      ? "--"
      : Math.floor((displayRemaining / 1000) % 60);

  const birthdayArrived =
    previewMode === "after" ||
    (previewMode === "live" && remaining === 0);

  
  const timeBlocks = [
    { value: days, label: "DAYS" },
    { value: String(hours).padStart(2, "0"), label: "HOURS" },
    { value: String(minutes).padStart(2, "0"), label: "MINS" },
    { value: String(seconds).padStart(2, "0"), label: "SECS" },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#EDE7FF] px-5 py-8 text-[#39345E]">

      {/* Decorative background shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#D4C7FF] opacity-60 blur-2xl" />
        <div className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-[#C9E7FF] opacity-70 blur-2xl" />

        {decorations.map((item, index) => (
          <motion.span
            key={index}
            className="absolute select-none text-2xl text-[#8580C5]"
            style={{
              top: item.top,
              left: item.left,
              right: item.right,
            }}
            animate={{ y: [0, -12, 0], rotate: [0, 12, 0] }}
            transition={{
              duration: 4,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {item.emoji}
          </motion.span>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-3xl flex-col items-center justify-center text-center">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <p className="text-xs font-bold tracking-[0.3em] text-[#7770B2]">
            ♡ THE COUNTDOWN CLUB ♡
          </p>
          <p className="mt-2 text-[10px] tracking-[0.2em] text-[#928CBF]">
            AN OFFICIAL BIRTHDAY COUNTDOWN
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {birthdayArrived ? (
            <motion.div
              key="birthday"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center"
            >
              <span className="mb-5 text-6xl">🎂</span>
              <h1 className="font-serif text-5xl font-bold text-[#5650A1] sm:text-7xl">
                HAPPY 27TH,
                <br />
                TAYLOR!
              </h1>
              <p className="mt-6 text-lg">
                Your favourite person says you're pretty special. ♡
              </p>
                            {/* Cheeky message */}
              <div className="mx-auto mt-9 max-w-md rounded-2xl bg-[#FFF3BC] p-5 shadow-sm">
                <p className="mb-2 text-xs font-bold tracking-widest text-[#5650A1]">
                  YOUR DAILY REMINDER ✦
                </p>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={messageIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="text-sm leading-relaxed text-[#5650A1]"
                  >
                    {messages[messageIndex]}
                  </motion.p>
                </AnimatePresence>

                <button
                  onClick={() =>
                    setMessageIndex((prev) => (prev + 1) % messages.length)
                  }
                  className="mt-4 text-xs font-bold text-[#716cb8]  underline decoration-dotted underline-offset-4 hover:text-[#514080]"
                >
                  Another reminder, please ↗
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="countdown"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full"
            >
              {/* Main heading */}
              <p className="mb-4 text-sm font-semibold tracking-widest text-[#7770B2]">
                A VERY IMPORTANT ANNOUNCEMENT
              </p>

              <h1 className="font-serif text-4xl font-bold leading-tight text-[#49438D] sm:text-6xl">
                {days} DAYS TO
                <br />
                YOUR BIRTHDAY,
                <br />
                TAYLOR!
              </h1>

              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="my-5 text-4xl"
              >
                🎀
              </motion.div>

              <p className="mb-8 text-sm text-[#7770B2]">
                Just thought you should know. You're getting old. 🤭
              </p>

              {/* Countdown timer */}
              <div className="mx-auto grid max-w-xl grid-cols-4 gap-2 sm:gap-4">
                {timeBlocks.map((block) => (
                  <motion.div
                    key={block.label}
                    className="rounded-2xl border border-white/80 bg-white/80 px-2 py-5 shadow-sm backdrop-blur-sm sm:py-7"
                  >
                    <p className="font-serif text-3xl font-bold tabular-nums text-[#5650A1] sm:text-5xl">
                      {block.value}
                    </p>
                    <p className="mt-2 text-[9px] font-bold tracking-widest text-[#9992C5] sm:text-xs">
                      {block.label}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Cheeky message */}
              <div className="mx-auto mt-9 max-w-md rounded-2xl bg-[#FFF3BC] p-5 shadow-sm">
                <p className="mb-2 text-xs font-bold tracking-widest text-[#9C7B37]">
                  YOUR DAILY REMINDER ✦
                </p>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={messageIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="text-sm leading-relaxed text-[#786039]"
                  >
                    {messages[messageIndex]}
                  </motion.p>
                </AnimatePresence>

                <button
                  onClick={() =>
                    setMessageIndex((prev) => (prev + 1) % messages.length)
                  }
                  className="mt-4 text-xs font-bold text-[#8A6C36] underline decoration-dotted underline-offset-4 hover:text-[#514080]"
                >
                  Another reminder, please ↗
                </button>
              </div>

              {/* Surprise button */}
              <button
                onClick={() => setShowSurprise(!showSurprise)}
                className="mt-8 rounded-full bg-[#6962AD] px-7 py-4 text-xs font-bold tracking-widest text-white shadow-lg shadow-[#6962AD]/20 transition-all hover:-translate-y-1 hover:bg-[#514A96]"
              >
                {showSurprise ? "OKAY, OKAY 🤭" : "CAN I TELL YOU A SECRET?"}
              </button>

              <AnimatePresence>
                {showSurprise && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="mx-auto mt-5 max-w-sm rounded-2xl border border-white bg-white/80 p-5"
                  >
                    <p className="font-serif text-xl italic text-[#5650A1]">
                      You're my favourite plot twist. ♡
                    </p>
                    <p className="mt-2 text-xs text-[#7770B2]">
                      And yes, I have something planned. That's all you're
                      getting out of me.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-14 text-[10px] font-semibold tracking-[0.2em] text-[#9992C5]"
        >
          MADE WITH LOVE, AND A LITTLE BIT OF MORE LOVE ♡
        </motion.footer>
      </div>
    </main>
  );
}