import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { birthdayConfig, type VideoMemory } from "../../config/birthday";
import SmartImage from "../shared/SmartImage";
import Reveal from "../shared/Reveal";
import RowScrollButtons from "../shared/RowScrollButtons";
import VideoModal from "../VideoModal/VideoModal";

export default function VideoRow() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<VideoMemory | null>(null);

  return (
    <section id="videos" className="relative bg-noir-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-3xl tracking-wide text-ivory sm:text-4xl">Our Little Movies 🎬</h2>
        </Reveal>
      </div>

      <div className="group/row relative mt-8 pl-5 sm:pl-8">
        <div
          ref={scrollerRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pr-5 sm:gap-5 sm:pr-8"
        >
          {birthdayConfig.videos.map((video) => (
            <motion.button
              key={video.id}
              type="button"
              onClick={() => setActive(video)}
              className="group relative aspect-video w-64 flex-shrink-0 snap-start overflow-hidden rounded-lg bg-noir-800 outline-none sm:w-80"
              whileHover={{ scale: 1.05, zIndex: 10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <SmartImage
                src={video.thumbnail}
                alt={video.title}
                fallbackLabel={video.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/25 transition-colors duration-300 group-hover:bg-black/40" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-ivory backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-crimson-600/90">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-3">
                <p className="text-left text-sm font-semibold text-ivory sm:text-base">{video.title}</p>
              </div>
            </motion.button>
          ))}
        </div>
        <RowScrollButtons scrollerRef={scrollerRef} />
      </div>

      <AnimatePresence>{active && <VideoModal video={active} onClose={() => setActive(null)} />}</AnimatePresence>
    </section>
  );
}
