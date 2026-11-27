import React from "react";
import { Sparkles } from "lucide-react";

/**
 * 4-Pillar Synthesized Custom AI Action Plan Card.
 */
export default function ActionPlanCard({ plan, onDismiss }) {
  if (!plan) return null;

  return (
    <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-300 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-teal-800 font-bold inline-flex items-center gap-1">
            <Sparkles size={11} aria-hidden="true" />
            <span>{plan.source}</span>
          </span>
          <h3 className="text-sm font-bold text-stone-900">{plan.headline}</h3>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          className="text-xs text-stone-700 hover:text-stone-950 cursor-pointer"
        >
          Dismiss
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <div className="p-3 rounded-xl bg-stone-100 border border-stone-200">
          <strong className="text-orange-700 block mb-1">1. Low-Emission Daily Routine</strong>
          <p className="text-stone-800 leading-relaxed">{plan.routine}</p>
        </div>
        <div className="p-3 rounded-xl bg-stone-100 border border-stone-200">
          <strong className="text-orange-700 block mb-1">2. Priority Indoor Hacks</strong>
          <p className="text-stone-800 leading-relaxed">{plan.indoorHack}</p>
        </div>
        <div className="p-3 rounded-xl bg-stone-100 border border-stone-200">
          <strong className="text-orange-700 block mb-1">3. Sustainable Alternatives</strong>
          <p className="text-stone-800 leading-relaxed">{plan.ecoSwap}</p>
        </div>
        <div className="p-3 rounded-xl bg-teal-50 border border-stone-200">
          <strong className="text-teal-800 block mb-1">4. Direct Measurable Impact</strong>
          <p className="text-teal-900 leading-relaxed">{plan.directImpact}</p>
        </div>
      </div>
    </div>
  );
}
