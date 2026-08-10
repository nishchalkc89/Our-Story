import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { birthdayConfig, type Reason } from "../../config/birthday";
import Reveal from "../shared/Reveal";
import RowScrollButtons from "../shared/RowScrollButtons";

function ReasonCard({ reason }: { reason: Reason }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className="relative h-44 w-56 flex-shrink-0 snap-start outline-none sm:h-52 sm:w-64"
      style={{ perspective: "1000px" }}
      aria-label={reason.title}
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-xl border border-crimson-900/40 bg-gradient-to-br from-noir-800 to-noir-900 p-5 text-center"
          style={{ backfaceVisibility: "hidden" }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="text-crimson-500">
            <path d="M12 21s-6.716-4.35-9.428-8.06C.86 10.42 1.2 6.9 4.05 5.1c2.53-1.6 5.1-.6 6.95 1.5 1.85-2.1 4.42-3.1 6.95-1.5 2.85 1.8 3.19 5.32 1.48 7.84C18.716 16.65 12 21 12 21z" />
          </svg>
          <p className="font-serif text-lg italic text-ivory sm:text-xl">{reason.title}</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-ivory-dim/50">Tap to reveal</p>
        </div>

        <div
          className="absolute inset-0 flex items-center justify-center rounded-xl border border-crimson-700/60 bg-gradient-to-br from-crimson-900 to-noir-900 p-5 text-center"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <p className="font-serif text-base italic leading-relaxed text-ivory sm:text-lg">{reason.detail}</p>
        </div>
      </motion.div>
    </button>
  );
}

export default function ReasonsSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="relative bg-noir-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-3xl tracking-wide text-ivory sm:text-4xl">
            Reasons I Keep Falling For You ❤️
          </h2>
        </Reveal>
      </div>

      <div className="group/row relative mt-8 pl-5 sm:pl-8">
        <div
          ref={scrollerRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pr-5 sm:gap-5 sm:pr-8"
        >
          {birthdayConfig.reasons.map((reason) => (
            <ReasonCard key={reason.id} reason={reason} />
          ))}
        </div>
        <RowScrollButtons scrollerRef={scrollerRef} />
      </div>
    </section>
  );
}
