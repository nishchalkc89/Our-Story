import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCountdown } from "../../hooks/useCountdown";
import { birthdayConfig } from "../../config/birthday";
import Reveal from "../shared/Reveal";

const UNITS = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
] as const;

export default function Countdown() {
  const countdown = useCountdown(birthdayConfig.birthday);

  const particles = useMemo(
    () =>
      Array.from({ length: 22 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 7 + Math.random() * 6,
        size: 4 + Math.random() * 6,
      })),
    []
  );

  return (
    <section id="countdown" className="relative overflow-hidden bg-noir-950 px-5 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(179,26,36,0.12),transparent_60%)]" />

      <AnimatePresence>
        {countdown.isComplete && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {particles.map((p) => (
              <motion.span
                key={p.id}
                className="absolute top-0 rounded-full bg-crimson-400/70"
                style={{ left: `${p.left}%`, width: p.size, height: p.size }}
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: "110vh", opacity: [0, 1, 1, 0] }}
                transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {!countdown.isComplete ? (
          <Reveal>
            <h2 className="font-display text-4xl tracking-wide text-ivory sm:text-5xl">
              Something Special Is Coming... 🎂
            </h2>
            <div className="mt-12 grid grid-cols-4 gap-3 sm:gap-6">
              {UNITS.map((unit) => (
                <div
                  key={unit.key}
                  className="rounded-xl border border-crimson-800/40 bg-white/5 py-5 backdrop-blur-sm sm:py-8"
                >
                  <span className="block font-display text-4xl text-crimson-400 sm:text-6xl">
                    {String(countdown[unit.key]).padStart(2, "0")}
                  </span>
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-ivory-dim sm:text-xs">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
            <h2 className="text-shadow-cinematic font-display text-4xl tracking-wide text-ivory sm:text-6xl">
              HAPPY BIRTHDAY, {birthdayConfig.herName.toUpperCase()} ❤️🎂
            </h2>
            <p className="mt-4 font-serif text-lg italic text-ivory-dim">Every year, I fall for you all over again.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
