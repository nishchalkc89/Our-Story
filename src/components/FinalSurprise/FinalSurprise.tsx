import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { birthdayConfig } from "../../config/birthday";

const STAGES = [
  { text: "The End?", hold: 2200, className: "font-display text-4xl sm:text-6xl text-ivory-dim" },
  { text: "No.", hold: 1700, className: "font-display text-5xl sm:text-7xl text-crimson-500" },
  {
    text: "This is only the beginning. ❤️",
    hold: 2600,
    className: "font-display text-3xl sm:text-5xl text-ivory",
  },
  {
    text: "Season 2 coming soon...",
    hold: 2200,
    className: "font-serif italic text-xl sm:text-3xl text-ivory-dim",
  },
];

export default function FinalSurprise() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [started, setStarted] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (inView) setStarted(true);
  }, [inView]);

  useEffect(() => {
    if (!started || finished) return;
    if (stageIndex >= STAGES.length) {
      setFinished(true);
      return;
    }
    const t = setTimeout(() => setStageIndex((i) => i + 1), STAGES[stageIndex].hold);
    return () => clearTimeout(t);
  }, [started, stageIndex, finished]);

  return (
    <section ref={ref} className="film-grain relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-black px-6 py-24 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(179,26,36,0.1),transparent_65%)]" />

      <AnimatePresence mode="wait">
        {started && !finished && stageIndex < STAGES.length && (
          <motion.p
            key={stageIndex}
            className={`text-shadow-cinematic relative z-10 tracking-wide ${STAGES[stageIndex].className}`}
            initial={{ opacity: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
          >
            {STAGES[stageIndex].text}
          </motion.p>
        )}
      </AnimatePresence>

      {finished && (
        <motion.div
          className="relative z-10 flex flex-col items-center gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="font-display text-3xl tracking-widest text-ivory sm:text-5xl">
            {birthdayConfig.herName} <span className="text-crimson-500">❤️</span> {birthdayConfig.yourName}
          </p>
          <p className="font-serif text-xl italic text-ivory-dim sm:text-2xl">
            {birthdayConfig.finalSurprise.closingLine}
          </p>
        </motion.div>
      )}
    </section>
  );
}
