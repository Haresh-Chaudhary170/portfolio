import { useSwipeable } from "react-swipeable";
import { useState } from "react";

export default function ProjectSlider({
  images,
}: {
  images: { src: string; title: string; desc: string }[];
}) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  const handlers = useSwipeable({
    onSwipedLeft: () => next(),
    onSwipedRight: () => prev(),
    trackTouch: true,
    trackMouse: true,
  });

  const zoomHandlers = useSwipeable({
    onSwipedLeft: () => next(),
    onSwipedRight: () => prev(),
    preventScrollOnSwipe: true,
    trackTouch: true,
    trackMouse: true,
  });

  const current = images[index];

  return (
    <>
      {/* NORMAL SLIDER */}
      <div {...handlers} className="relative w-full overflow-hidden select-none">
        <img
          src={current.src}
          className="w-full h-72 sm:h-96 object-cover rounded-xl shadow-lg transition-all duration-500 cursor-zoom-in"
          onClick={() => setZoomed(true)}
        />

        {/* TITLE + DESCRIPTION */}
        <div className="mt-4 text-center">
          <h4 className="text-xl font-bold text-gray-900 dark:text-white">
            {current.title}
          </h4>
          <p className="text-gray-600 dark:text-gray-300 text-sm mt-1 max-w-md mx-auto">
            {current.desc}
          </p>
        </div>

        {/* LEFT Button */}
        <button
          onClick={prev}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 dark:bg-gray-900/70 hover:bg-white p-3 rounded-full shadow"
        >
          ‹
        </button>

        {/* RIGHT Button */}
        <button
          onClick={next}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 dark:bg-gray-900/70 hover:bg-white p-3 rounded-full shadow"
        >
          ›
        </button>

        {/* DOTS */}
        <div className="flex justify-center mt-4 gap-2">
          {images.map((_, i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
                index === i
                  ? "bg-indigo-600 dark:bg-indigo-400 scale-125"
                  : "bg-gray-400 dark:bg-gray-600"
              }`}
            ></div>
          ))}
        </div>
      </div>

      {/* ZOOM MODE (with swipe) */}
      {zoomed && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[1200] flex justify-center items-center p-4 overflow-auto"
          onClick={() => setZoomed(false)}
        >
          <div
            {...zoomHandlers}
            className="max-w-full max-h-none rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()} // Prevent closing while tapping image
          >
            <img
              src={current.src}
              className="max-w-full max-h-[90vh] object-contain rounded-xl"
            />
          </div>

          {/* ZOOM MODE BUTTONS */}
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-4 rounded-full backdrop-blur"
          >
            ‹
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-4 rounded-full backdrop-blur"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
