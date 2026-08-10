import { motion } from "framer-motion";
import { birthdayConfig } from "../../config/birthday";
import SmartImage from "../shared/SmartImage";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="vignette relative flex h-[100svh] min-h-[560px] w-full items-end overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
      >
        <SmartImage
          src={birthdayConfig.heroImage}
          alt={birthdayConfig.herName}
          fallbackLabel="Hero photo"
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-noir-950 via-noir-950/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-noir-950/80 via-transparent to-noir-950/30" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
        <motion.p
          className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-crimson-400 sm:text-sm"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          A film about us
        </motion.p>

        <motion.h1
          className="text-shadow-cinematic font-display text-6xl leading-[0.95] tracking-wide text-ivory sm:text-8xl md:text-9xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55 }}
        >
          {birthdayConfig.herName}
        </motion.h1>

        <motion.p
          className="mt-5 max-w-xl font-serif text-lg italic text-ivory-dim sm:text-2xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75 }}
        >
          {birthdayConfig.heroTagline}
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap items-center gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95 }}
        >
          <button
            type="button"
            onClick={() => scrollTo("our-story")}
            className="flex items-center gap-2 rounded-md bg-ivory px-6 py-3 text-sm font-semibold text-noir-950 transition-transform duration-300 hover:scale-105 hover:bg-white sm:text-base"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
            Play Our Story
          </button>
          <button
            type="button"
            onClick={() => scrollTo("memories")}
            className="flex items-center gap-2 rounded-md border border-ivory/40 bg-white/5 px-6 py-3 text-sm font-semibold text-ivory backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-ivory hover:bg-white/15 sm:text-base"
          >
            <span className="text-lg leading-none">+</span> My Memories
          </button>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-ivory-dim/60"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </section>
  );
}
