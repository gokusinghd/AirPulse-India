import React from "react";
import { Bot, Check, Copy, Sun } from "lucide-react";
import { useAirPulse } from "../../context/AirPulseContext.jsx";
import { getAQICategory } from "../../utils/aqi.js";

/**
 * Low-Emission Daily Routine Tab: 24h diurnal planner & completion tracker.
 */
export default function RoutineTab() {
  const {
    city,
    effectiveAirData,
    metrics,
    routineBlocks,
    routineCompleted,
    setRoutineCompleted,
    completedRoutineCount,
    safestWindowLabel,
    safestPoint,
    peakPoint,
    copiedKey,
    copyToClipboard,
    askAiWithTopic
  } = useAirPulse();
  return (
    <div id="panel-routine" role="tabpanel" aria-label="Daily Routine" className="space-y-6 animate-fadeIn">
      <div className="p-6 md:p-8 rounded-3xl bg-[#FFFDF9] border border-stone-200 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-stone-200">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-orange-700 font-bold">
              Tailored to {city.name} ({effectiveAirData.aqi} AQI) • {metrics.commuteObj.label} • {metrics.homeObj.label}
            </span>
            <h2 className="font-display font-extrabold text-xl text-stone-900 mt-1">
              Low-Emission Daily Defense Routine
            </h2>
            <p className="text-xs text-stone-700 mt-0.5">
              Time-blocked actions synchronized with today&apos;s thermal inversion curve to cut lung dose &amp; neighborhood emissions
            </p>
          </div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="px-3.5 py-2 rounded-2xl bg-stone-100 border border-stone-200 text-center">
              <span className="text-[11px] font-mono text-stone-700 block">ADOPTED TODAY</span>
              <span className="font-mono font-black text-base text-orange-700">
                {completedRoutineCount} / {routineBlocks.length}
              </span>
            </div>
            <div className="px-3.5 py-2 rounded-2xl bg-teal-50 border border-stone-200 text-center">
              <span className="text-[11px] font-mono text-teal-800 block">FAMILY AVOIDED</span>
              <span className="font-mono font-black text-base text-teal-700">
                {metrics.familyPm25AvoidedMgDay} mg
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                const summary = `*AirPulse India Daily Routine — ${city.name} (${effectiveAirData.aqi} AQI)*\n${routineBlocks
                  .map((b) => `• *${b.time}* (${b.title}): ${b.action} [${b.directImpact}]`)
                  .join("\n")}\n\nImpact: Saves ${metrics.familyPm25AvoidedMgDay} mg PM2.5/day for our family!`;
                copyToClipboard("dailyRoutine", summary);
              }}
              className="px-3.5 py-2.5 rounded-2xl bg-orange-100 hover:bg-orange-200 border border-orange-300 text-xs font-bold text-orange-900 flex items-center gap-1.5 cursor-pointer"
            >
              <Copy size={13} aria-hidden="true" />
              <span>{copiedKey === "dailyRoutine" ? "Copied!" : "Share Routine"}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                askAiWithTopic(
                  `Customize my daily routine in ${city.name} at ${effectiveAirData.aqi} AQI`
                )
              }
              className="px-3.5 py-2.5 rounded-2xl bg-orange-700 hover:bg-orange-800 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer"
            >
              <Bot size={13} aria-hidden="true" />
              <span>Refine with AI</span>
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {routineBlocks.map((block) => {
            const done = !!routineCompleted[block.id];
            return (
              <button
                key={block.id}
                type="button"
                aria-pressed={done}
                onClick={() =>
                  setRoutineCompleted((prev) => ({ ...prev, [block.id]: !prev[block.id] }))
                }
                className={`w-full text-left p-4 md:p-5 rounded-2xl border cursor-pointer transition-all ${
                  done
                    ? "bg-teal-50 border-orange-400 shadow-[0_0_20px_rgba(194,65,12,0.15)]"
                    : "bg-[#FFFDF9] border-stone-200 hover:border-orange-300"
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    aria-hidden="true"
                    className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border shrink-0 transition-colors ${
                      done
                        ? "bg-orange-700 border-orange-600 text-white"
                        : "bg-stone-100 border-stone-200 text-transparent"
                    }`}
                  >
                    <Check size={13} />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-stone-100 border border-stone-200 text-xs font-mono font-bold text-orange-900">
                          {block.time}
                        </span>
                        <h3 className="text-sm font-bold text-stone-900">{block.title}</h3>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-teal-50 border border-stone-200 text-[11px] font-mono font-bold text-teal-800">
                          {block.directImpact}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-300 text-[11px] font-mono font-bold text-amber-800">
                          {block.emissionImpact}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-stone-800 leading-relaxed">{block.action}</p>

                    <div className="text-xs text-stone-700 bg-stone-100 px-3 py-2 rounded-xl border border-stone-200">
                      <strong className="text-orange-700">Direct Impact &amp; Why:</strong> {block.why}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-6 md:p-8 rounded-3xl bg-[#FFFDF9] border border-stone-200 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
          <div>
            <h2 className="font-display font-extrabold text-lg text-stone-900">
              24-Hour Diurnal Dispersion Windows ({city.name})
            </h2>
            <p className="text-xs text-stone-700 mt-0.5">
              Hourly AQI trajectory guiding when to seal doors vs. cross-ventilate
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-stone-200 text-teal-800 text-xs font-bold">
            <Sun size={13} aria-hidden="true" />
            <span>Safest Window: {safestWindowLabel}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {effectiveAirData.trend.slice(0, 6).map((point) => {
            const cat = getAQICategory(point.aqi);
            const isSafeWindow = point.aqi === safestPoint.aqi;
            const isPeak = point.aqi === peakPoint.aqi;

            return (
              <div
                key={point.time}
                className={`p-4 rounded-2xl border text-center transition-all ${
                  isPeak
                    ? "bg-teal-50 border-orange-500 shadow-[0_0_20px_rgba(194,65,12,0.3)]"
                    : isSafeWindow
                    ? "bg-teal-50 border-orange-400 shadow-[0_0_15px_rgba(194,65,12,0.2)]"
                    : "bg-[#FFFDF9] border-stone-200"
                }`}
              >
                <span className="text-xs font-mono font-bold text-stone-700 block">{point.time}</span>
                <span className={`font-mono font-black text-3xl block my-1.5 ${cat.ringTextClass}`}>
                  {point.aqi}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider block text-stone-800">
                  {cat.status}
                </span>
                {isSafeWindow && (
                  <span className="text-[11px] font-extrabold text-orange-700 bg-orange-100 px-2 py-0.5 rounded-full mt-2 inline-block border border-stone-200">
                    Safe Air Out
                  </span>
                )}
                {isPeak && (
                  <span className="text-[11px] font-extrabold text-orange-900 bg-orange-100 px-2 py-0.5 rounded-full mt-2 inline-block border border-stone-200">
                    Peak Smog
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-4 rounded-2xl bg-stone-100 border border-stone-200 text-xs space-y-1.5">
          <span className="font-bold text-orange-700 block">
            Atmospheric Science: Why does timing your routine cut exposure by 25–40%?
          </span>
          <p className="text-stone-800 leading-relaxed">
            During winter nights, ground cooling forms a shallow Thermal Inversion Lid that traps
            exhaust and biomass smoke near street level. Midday solar warming triggers convective
            updrafts, expanding the boundary layer and diluting ground AQI briefly in the early afternoon.
          </p>
        </div>
      </div>
    </div>
  );
}
