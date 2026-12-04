"use client";

import { useEffect, useState } from "react";
import { RotateCw } from "lucide-react";

// Replace each null source with an image in public/images/portraits when the
// three photos are ready (for example: /images/portraits/peace-01.webp).
const portraits = [
  { id: "01", src: null, background: "from-slate-950 via-sky-950 to-indigo-950" },
  { id: "02", src: null, background: "from-zinc-900 via-blue-950 to-cyan-950" },
  { id: "03", src: null, background: "from-slate-900 via-indigo-950 to-violet-950" },
] as const;

export default function HeroPortraitStack() {
  const [frontIndex, setFrontIndex] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const interval = window.setInterval(() => {
      setFrontIndex((index) => (index + 1) % portraits.length);
    }, 4200);

    return () => window.clearInterval(interval);
  }, []);

  const bringNextForward = () => {
    setFrontIndex((index) => (index + 1) % portraits.length);
  };

  return (
    <div className="relative mx-auto w-fit px-5 pb-5 pt-4 sm:px-8 sm:pb-8">
      <div className="relative h-[360px] w-[300px] sm:h-[380px] sm:w-[320px]">
        {portraits.map((portrait, index) => {
          const position = (index - frontIndex + portraits.length) % portraits.length;

          return (
            <div
              key={portrait.id}
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden rounded-[1.75rem] border border-white/15 bg-zinc-950 shadow-2xl shadow-slate-950/25 transition-transform duration-700 motion-reduce:transition-none"
              style={{
                zIndex: portraits.length - position,
                transform: `translate(${position * 15}px, ${position * -13}px) scale(${1 - position * 0.035}) rotate(${position * 3}deg)`,
              }}
            >
              {portrait.src ? (
                <img
                  src={portrait.src}
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                />
              ) : (
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${portrait.background}`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_25%,rgba(56,189,248,0.28),transparent_50%)]" />
                  <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.18)_1px,transparent_1px)] [background-size:28px_28px]" />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 font-mono text-[10px] tracking-[0.2em] text-white/60 sm:p-6">
                    <span>ENGINEERING / {portrait.id}</span>
                    <span>NG</span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="select-none bg-gradient-to-b from-white via-sky-100 to-sky-500 bg-clip-text pl-2 font-mono text-8xl font-black tracking-[-0.12em] text-transparent sm:text-9xl">
                      PO
                    </span>
                  </div>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent px-5 pb-5 pt-20 sm:px-6 sm:pb-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-300">
                  Software engineer · CTO
                </p>
                <p className="mt-2 text-lg font-semibold tracking-tight text-white sm:text-xl">
                  Peace Oloruntoba
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={bringNextForward}
        className="absolute bottom-0 right-0 z-20 flex size-12 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-800 shadow-lg transition hover:-rotate-45 hover:border-sky-400 hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:text-sky-400"
        aria-label="Bring the next portrait card to the front"
      >
        <RotateCw aria-hidden="true" className="size-5" />
      </button>
    </div>
  );
}
