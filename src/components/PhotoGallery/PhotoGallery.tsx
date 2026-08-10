import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { birthdayConfig } from "../../config/birthday";
import SmartImage from "../shared/SmartImage";
import Reveal from "../shared/Reveal";
import Lightbox from "./Lightbox";

export default function PhotoGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const photos = birthdayConfig.photos;

  return (
    <section id="memories" className="relative bg-noir-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-3xl tracking-wide text-ivory sm:text-4xl">
            Memories I Could Watch Forever 📸
          </h2>
        </Reveal>

        <div className="mt-10 columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
          {photos.map((photo, i) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(i)}
              className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-lg bg-noir-800 outline-none sm:mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              aria-label={`Open photo ${i + 1}`}
            >
              <SmartImage
                src={photo.image}
                alt={photo.caption}
                fallbackLabel="Photo"
                className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {photo.caption && (
                  <p className="p-3 text-left font-serif text-sm italic text-ivory-dim">{photo.caption}</p>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <Lightbox
            photos={photos}
            index={activeIndex}
            onClose={() => setActiveIndex(null)}
            onNavigate={setActiveIndex}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
