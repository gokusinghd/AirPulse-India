import React from "react";
import { Search, Sparkles } from "lucide-react";
import { POPULAR_CITIES } from "../data/cities.js";

/**
 * Compact editorial masthead with headline and quick city switcher pills.
 */
export default function HeroBanner({ city, setCity, onOpenSearch }) {
  return (
    <section className="relative bg-[#FFFDF9] border border-stone-200 rounded-3xl p-5 md:p-6 shadow-sm space-y-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-300 text-orange-800 text-xs font-semibold">
            <Sparkles size={13} className="text-orange-700" aria-hidden="true" />
            <span>GenAI Smog Navigation • Location &amp; Lifestyle Tailored</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display tracking-tight text-stone-900 leading-tight">
            Precision Air Intelligence for{" "}
            <span className="text-orange-700">Indian Families &amp; RWAs</span>
          </h1>

          <p className="text-xs sm:text-sm text-stone-700 max-w-2xl leading-relaxed">
            Low-emission daily routines, frugal indoor air hacks, and sustainable community swaps
            tailored to your city and household — with transparent health &amp; emission impact.
          </p>
        </div>
      </div>

      <div
        className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-stone-200"
        role="group"
        aria-label="Quick city selector"
      >
        {POPULAR_CITIES.slice(0, 6).map((c) => {
          const isSelected = city.name === c.name;
          return (
            <button
              key={c.name}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setCity(c)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                isSelected
                  ? "bg-orange-700 text-white border border-orange-700 shadow-sm"
                  : "bg-stone-100 text-stone-700 hover:text-stone-950 hover:bg-stone-200 border border-stone-200"
              }`}
            >
              {c.name}
            </button>
          );
        })}
        <button
          type="button"
          onClick={onOpenSearch}
          className="px-3 py-1 rounded-full text-xs font-semibold bg-stone-100 text-orange-800 hover:bg-stone-200 border border-orange-300 flex items-center gap-1 cursor-pointer"
        >
          <Search size={11} aria-hidden="true" />
          <span>More Cities</span>
        </button>
      </div>
    </section>
  );
}
