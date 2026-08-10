import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { birthdayConfig } from "../../config/birthday";
import Reveal from "../shared/Reveal";

type Stage = "closed" | "opening" | "open";

function TypewriterLine({ text, active }: { text: string; active: boolean }) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    if (!active) return;
    setShown("");
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, 45);
    return () => clearInterval(interval);
  }, [active, text]);

  return (
    <span>
      {shown}
      {active && shown.length < text.length && <span className="animate-pulse">|</span>}
    </span>
  );
}

export default function LoveLetter() {
  const [stage, setStage] = useState<Stage>("closed");
  const letter = birthdayConfig.loveLetter;

  const handleOpen = () => {
    if (stage !== "closed") return;
    setStage("opening");
    setTimeout(() => setStage("open"), 750);
  };

  return (
    <section id="letter" className="relative overflow-hidden bg-noir-950 px-5 py-20 sm:px-8 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(179,26,36,0.1),transparent_60%)]" />

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="font-display text-3xl tracking-wide text-ivory sm:text-4xl">
            A Letter I Couldn't Say Enough
          </h2>
        </Reveal>

        <div className="relative mt-14 grid min-h-[420px] place-items-center">
          <AnimatePresence>
            {stage !== "open" ? (
              <motion.button
                key="envelope"
                type="button"
                onClick={handleOpen}
                className="group relative col-start-1 row-start-1 flex flex-col items-center gap-6 outline-none"
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.5 }}
                aria-label="Open my letter"
              >
                <div
                  className="relative h-48 w-72 sm:h-56 sm:w-80"
                  style={{ perspective: "800px" }}
                >
                  <div className="absolute inset-0 rounded-md border border-crimson-900/40 bg-gradient-to-b from-noir-800 to-noir-900 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:-translate-y-1" />
                  <motion.div
                    className="absolute inset-x-0 top-0 h-1/2 origin-top bg-gradient-to-b from-noir-700 to-noir-800"
                    style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", transformStyle: "preserve-3d" }}
                    animate={stage === "opening" ? { rotateX: -170 } : { rotateX: 0 }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                  />
                  <motion.span
                    className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-crimson-600 text-ivory shadow-[0_0_20px_rgba(179,26,36,0.7)]"
                    animate={stage === "opening" ? { opacity: 0, scale: 0.6 } : { opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 21s-6.716-4.35-9.428-8.06C.86 10.42 1.2 6.9 4.05 5.1c2.53-1.6 5.1-.6 6.95 1.5 1.85-2.1 4.42-3.1 6.95-1.5 2.85 1.8 3.19 5.32 1.48 7.84C18.716 16.65 12 21 12 21z" />
                    </svg>
                  </motion.span>
                </div>
                <span className="font-serif text-lg italic text-ivory-dim transition-colors group-hover:text-crimson-400">
                  Open My Letter ❤️
                </span>
              </motion.button>
            ) : (
              <motion.div
                key="letter"
                className="col-start-1 row-start-1 w-full rounded-xl border border-white/10 bg-noir-900/80 p-6 text-left shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-sm sm:p-10"
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-serif text-xl italic text-ivory sm:text-2xl">
                  <TypewriterLine text={letter.salutation} active={stage === "open"} />
                </p>

                <div className="mt-5 space-y-4">
                  {letter.paragraphs.map((paragraph, i) => (
                    <motion.p
                      key={i}
                      className="font-serif text-base leading-relaxed text-ivory-dim sm:text-lg"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.9 + i * 0.35 }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                <motion.div
                  className="mt-8 text-right"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.9 + letter.paragraphs.length * 0.35 + 0.3 }}
                >
                  <p className="font-serif italic text-ivory-dim">{letter.signOff}</p>
                  <p className="mt-1 font-display text-2xl tracking-wide text-crimson-400">
                    {birthdayConfig.yourName} ❤️
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
