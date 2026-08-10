import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { birthdayConfig } from "../../config/birthday";
import Modal from "../shared/Modal";
import SmartImage from "../shared/SmartImage";

export default function SecretSurprise() {
  const [clicks, setClicks] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const secret = birthdayConfig.secretSurprise;

  useEffect(() => {
    if (clicks >= secret.clicksRequired) setRevealed(true);
  }, [clicks, secret.clicksRequired]);

  const handleClick = () => {
    if (revealed) return;
    setClicks((c) => c + 1);
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={handleClick}
        className="fixed bottom-5 left-5 z-40 flex h-10 w-10 items-center justify-center text-crimson-700/30 outline-none transition-colors duration-300 hover:text-crimson-500/70 sm:bottom-6 sm:left-6"
        animate={{ scale: clicks > 0 && !revealed ? [1, 1.25, 1] : 1 }}
        transition={{ duration: 0.3 }}
        aria-label="A little heart"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21s-6.716-4.35-9.428-8.06C.86 10.42 1.2 6.9 4.05 5.1c2.53-1.6 5.1-.6 6.95 1.5 1.85-2.1 4.42-3.1 6.95-1.5 2.85 1.8 3.19 5.32 1.48 7.84C18.716 16.65 12 21 12 21z" />
        </svg>
      </motion.button>

      <AnimatePresence>
        {revealed && (
          <Modal onClose={() => setRevealed(false)} labelledBy="secret-surprise-title">
            <div className="p-6 text-center sm:p-10">
              <p id="secret-surprise-title" className="font-serif text-2xl italic text-ivory sm:text-3xl">
                {secret.message}
              </p>
              {secret.detail && (
                <p className="mt-5 font-serif text-base leading-relaxed text-ivory-dim sm:text-lg">
                  {secret.detail}
                </p>
              )}
              {secret.image && (
                <div className="mt-6 overflow-hidden rounded-lg">
                  <SmartImage src={secret.image} alt="A secret memory" fallbackLabel="A secret photo" className="w-full object-cover" />
                </div>
              )}
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
}
