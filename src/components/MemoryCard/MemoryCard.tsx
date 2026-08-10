import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Memory } from "../../config/birthday";
import SmartImage from "../shared/SmartImage";
import Modal from "../shared/Modal";

interface MemoryCardProps {
  memory: Memory;
}

export default function MemoryCard({ memory }: MemoryCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative aspect-[2/3] w-40 flex-shrink-0 snap-start overflow-hidden rounded-lg bg-noir-800 outline-none sm:w-52"
        whileHover={{ scale: 1.06, zIndex: 10 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <SmartImage
          src={memory.image}
          alt={memory.title}
          fallbackLabel={memory.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 p-3 text-left sm:p-4">
          <p className="font-sans text-sm font-semibold text-ivory sm:text-base">{memory.title}</p>
          <p className="mt-0.5 text-[11px] uppercase tracking-wide text-crimson-400">{memory.date}</p>
        </div>
      </motion.button>

      <AnimatePresence>
        {open && (
          <Modal onClose={() => setOpen(false)} labelledBy={`memory-${memory.id}`}>
            <div className="aspect-video w-full overflow-hidden bg-noir-800">
              {memory.video ? (
                <video src={memory.video} controls playsInline className="h-full w-full object-cover" />
              ) : (
                <SmartImage src={memory.image} alt={memory.title} fallbackLabel={memory.title} className="h-full w-full object-cover" />
              )}
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-crimson-400">{memory.date}</p>
              <h3 id={`memory-${memory.id}`} className="mt-2 font-display text-3xl tracking-wide text-ivory sm:text-4xl">
                {memory.title}
              </h3>
              <p className="mt-4 font-serif text-lg italic leading-relaxed text-ivory-dim">{memory.description}</p>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
}
