import { useRef } from "react";
import { birthdayConfig } from "../../config/birthday";
import MemoryCard from "../MemoryCard/MemoryCard";
import Reveal from "../shared/Reveal";
import RowScrollButtons from "../shared/RowScrollButtons";

export default function MemoryRow() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="our-story" className="relative bg-noir-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-3xl tracking-wide text-ivory sm:text-4xl">Our Story ❤️</h2>
        </Reveal>
      </div>

      <div className="group/row relative mt-8 pl-5 sm:pl-8">
        <div
          ref={scrollerRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pr-5 sm:gap-5 sm:pr-8"
        >
          {birthdayConfig.memories.map((memory) => (
            <MemoryCard key={memory.id} memory={memory} />
          ))}
        </div>
        <RowScrollButtons scrollerRef={scrollerRef} />
      </div>
    </section>
  );
}
