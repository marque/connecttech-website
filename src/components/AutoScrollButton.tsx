"use client";

import { useEffect, useState } from "react";

export default function AutoScrollButton({ pixelsPerFrame = 2 }: { pixelsPerFrame?: number }) {
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    let frame: number;
    let fractionalPixels = 0;
    function scroll() {
      fractionalPixels += pixelsPerFrame;
      const step = Math.floor(fractionalPixels);
      fractionalPixels -= step;
      const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      if (remaining <= step) {
        window.scrollTo({ top: 0, behavior: "instant" });
      } else {
        window.scrollBy({ top: step, behavior: "instant" });
      }
      frame = requestAnimationFrame(scroll);
    }

    frame = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(frame);
  }, [running, pixelsPerFrame]);

  return (
    <button
      type="button"
      onClick={() => setRunning(!running)}
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] md:bottom-6 md:right-6 z-50 min-h-11 px-4 py-3 rounded-full font-bold text-sm shadow-lg transition-all duration-300 hover:scale-105 text-white ${
        running ? "bg-red-500 hover:bg-red-600" : "bg-gray-900 hover:bg-gray-800"
      }`}
    >
      {running ? "Stop Scroll" : "Auto-Scroll"}
    </button>
  );
}
