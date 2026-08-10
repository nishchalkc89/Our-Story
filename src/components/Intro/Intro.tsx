import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAudio } from "../../context/AudioContext";

interface IntroProps {
  onComplete: () => void;
}

const LINES = [
  "Tonight, there is something special waiting for you…",
  "A story about someone very special.",
];

export default function Intro({ onComplete }: IntroProps) {
  const { begin } = useAudio();
  const [started, setStarted] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);

  const handleBegin = () => {
    if (started) return;
    setStarted(true);
    begin();
  };

  useEffect(() => {
    if (!started) return;
    if (lineIndex >= LINES.length) {
      const t = setTimeout(onComplete, 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setLineIndex((i) => i + 1), 3400);
    return () => clearTimeout(t);
  }, [started, lineIndex, onComplete]);

  return (
    <div className="film-grain fixed inset-0 z-50 flex items-center justify-center bg-black">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(179,26,36,0.08),transparent_65%)]" />

      {!started && (
        <motion.button
          type="button"
          onClick={handleBegin}
          className="group relative z-10 flex flex-col items-center gap-5 px-8 text-center outline-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6 }}
          aria-label="Begin the experience"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-all duration-500 group-hover:border-crimson-500 group-hover:scale-110 animate-[shimmer_2.5s_ease-in-out_infinite]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="font-serif text-lg italic text-ivory-dim">
            Tap to begin
          </span>
        </motion.button>
      )}

      <AnimatePresence mode="wait">
        {started && lineIndex < LINES.length && (
          <motion.p
            key={lineIndex}
            className="text-shadow-cinematic absolute z-10 max-w-2xl px-8 text-center font-serif text-2xl italic leading-relaxed text-ivory sm:text-3xl md:text-4xl"
            initial={{ opacity: 0, filter: "blur(8px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(8px)" }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
          >
            {LINES[lineIndex]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
