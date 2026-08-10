import type { RefObject } from "react";

interface RowScrollButtonsProps {
  scrollerRef: RefObject<HTMLDivElement | null>;
  amount?: number;
}

export default function RowScrollButtons({ scrollerRef, amount = 480 }: RowScrollButtonsProps) {
  const scroll = (dir: 1 | -1) => {
    scrollerRef.current?.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => scroll(-1)}
        aria-label="Scroll left"
        className="absolute left-0 top-0 z-10 hidden h-full w-12 items-center justify-center bg-gradient-to-r from-noir-950 to-transparent text-ivory opacity-0 transition-opacity duration-300 group-hover/row:opacity-100 md:flex"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => scroll(1)}
        aria-label="Scroll right"
        className="absolute right-0 top-0 z-10 hidden h-full w-12 items-center justify-center bg-gradient-to-l from-noir-950 to-transparent text-ivory opacity-0 transition-opacity duration-300 group-hover/row:opacity-100 md:flex"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </>
  );
}
