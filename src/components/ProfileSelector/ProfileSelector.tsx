import { useState } from "react";
import { motion } from "framer-motion";
import { birthdayConfig } from "../../config/birthday";
import SmartImage from "../shared/SmartImage";

interface ProfileSelectorProps {
  onSelect: () => void;
}

export default function ProfileSelector({ onSelect }: ProfileSelectorProps) {
  const [selected, setSelected] = useState(false);

  const handleSelect = () => {
    if (selected) return;
    setSelected(true);
    setTimeout(onSelect, 950);
  };

  return (
    <motion.div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-noir-950 px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h1
        className="mb-12 text-center font-sans text-2xl font-light tracking-wide text-ivory sm:mb-16 sm:text-4xl"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
      >
        Who is this story for?
      </motion.h1>

      <motion.button
        type="button"
        onClick={handleSelect}
        className="group flex flex-col items-center gap-4 outline-none"
        initial={{ opacity: 0, y: 20 }}
        animate={
          selected
            ? { opacity: 1, scale: 1.15 }
            : { opacity: 1, y: 0 }
        }
        transition={{ duration: selected ? 0.8 : 0.9, delay: selected ? 0 : 0.5, ease: "easeInOut" }}
        aria-label={`Select ${birthdayConfig.herName}'s profile`}
      >
        <span
          className={`relative h-28 w-28 overflow-hidden rounded-xl border-2 transition-all duration-500 sm:h-40 sm:w-40 ${
            selected
              ? "border-crimson-500 shadow-[0_0_40px_rgba(179,26,36,0.6)]"
              : "border-transparent group-hover:border-ivory/70 group-hover:scale-105"
          }`}
        >
          <SmartImage
            src={birthdayConfig.profileImage}
            alt={birthdayConfig.herName}
            fallbackLabel="Her photo"
            className="h-full w-full object-cover"
          />
        </span>
        <span className="font-sans text-base text-ivory-dim transition-colors duration-300 group-hover:text-ivory sm:text-lg">
          {birthdayConfig.herName} ❤️
        </span>
        <span className="font-serif text-sm italic text-ivory-dim/60">The one and only.</span>
      </motion.button>

      <motion.p
        className="mt-14 text-xs uppercase tracking-[0.2em] text-ivory-dim/50 sm:mt-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: selected ? 0 : 1 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        Ready to watch our story?
      </motion.p>
    </motion.div>
  );
}
