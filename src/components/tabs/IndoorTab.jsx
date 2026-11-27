import React from "react";
import { CheckCircle2, XCircle, Zap } from "lucide-react";
import { useAirPulse } from "../../context/AirPulseContext.jsx";
import { INDOOR_HACKS_DATA } from "../../data/lifestyleData.js";
import DiyPurifierCard from "../indoor/DiyPurifierCard.jsx";

/**
 * Indoor Air Quality Hacks & Room ACH Simulator Tab.
 */
export default function IndoorTab() {
  const {
    city,
    effectiveAirData,
    indoorCategory,
    metrics,
    indoorActions,
    setIndoorActions,
    showDiyGuide,
    setShowDiyGuide,
    roomSqFt,
    setRoomSqFt,
    roomAchStats,
    askAiWithTopic
  } = useAirPulse();
  return (
    <div id="panel-indoor" role="tabpanel" aria-label="Indoor Hacks" className="space-y-6 animate-fadeIn">
      <div className="p-6 md:p-8 rounded-3xl bg-[#FFFDF9] border border-stone-200 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
          <div>
            <h2 className="font-display font-extrabold text-lg text-stone-900">
              Indoor Air Quality Hacks &amp; Room Simulator
            </h2>
            <p className="text-xs text-stone-700 mt-0.5">
              Tailored for your <strong className="text-stone-900">{metrics.homeObj.label}</strong> in{" "}
              <strong className="text-stone-900">{city.name}</strong>
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono text-stone-700">Simulated Room:</span>
            <span className={`font-mono font-black text-2xl ${indoorCategory.ringTextClass}`}>
              ~{metrics.protectedIndoorAQI} AQI
            </span>
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${indoorCategory.badgeBorderClass}`}>
              {indoorCategory.status}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-red-50 border border-red-500/30 text-center">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-red-700 inline-flex items-center gap-1.5">
              <XCircle size={13} aria-hidden="true" />
              <span>Unsealed + Sources</span>
            </span>
            <span className="font-mono font-black text-3xl md:text-4xl text-red-700 my-1.5 block">
              ~{metrics.unshieldedIndoorAQI} AQI
            </span>
            <p className="text-xs text-stone-700">
              Draft infiltration + cooking &amp; incense smoke (~{metrics.unshieldedPM25} µg/m³ PM2.5)
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-teal-50 border border-stone-200 text-center">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-800 inline-flex items-center gap-1.5">
              <CheckCircle2 size={13} aria-hidden="true" />
              <span>With Active IAQ Hacks</span>
            </span>
            <span className="font-mono font-black text-3xl md:text-4xl text-teal-700 my-1.5 block">
              ~{metrics.protectedIndoorAQI} AQI
            </span>
            <p className="text-xs text-stone-700">
              Protected indoor air (~{metrics.protectedPM25} µg/m³ PM2.5)
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-orange-50 border border-orange-300 text-center flex flex-col justify-center">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-orange-900 inline-flex items-center justify-center gap-1.5">
              <Zap size={13} aria-hidden="true" />
              <span>Direct Family Impact</span>
            </span>
            <span className="font-mono font-black text-3xl text-stone-900 my-1 block">
              {metrics.pm25AvoidedMg} mg
            </span>
            <p className="text-xs text-orange-900 font-medium">
              PM2.5 avoided/person/day ({metrics.cigarettesAvoided} fewer cigs eq)
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-1">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-stone-700 block">
            Toggle low-cost indoor hacks applied in your home:
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {INDOOR_HACKS_DATA.map((hack) => {
              const active = !!indoorActions[hack.key];
              return (
                <label
                  key={hack.key}
                  className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer transition-all ${
                    active
                      ? "bg-teal-50 border-orange-400 shadow-[0_0_15px_rgba(194,65,12,0.15)]"
                      : "bg-[#FFFDF9] border-stone-200 hover:border-orange-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={(e) =>
                      setIndoorActions({ ...indoorActions, [hack.key]: e.target.checked })
                    }
                    className="mt-1 h-4 w-4 rounded accent-orange-700 cursor-pointer shrink-0"
                  />
                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-bold text-stone-900 leading-snug">{hack.title}</span>
                      <span className="font-mono text-[11px] font-extrabold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-full border border-stone-200 shrink-0">
                        {hack.badge}
                      </span>
                    </div>
                    <p className="text-xs text-stone-800 leading-relaxed">{hack.desc}</p>
                    <div className="flex items-center justify-between text-[11px] pt-1 border-t border-stone-200">
                      <span className="text-stone-700">{hack.why}</span>
                      <span className="font-mono font-bold text-orange-700 shrink-0 ml-2">
                        {hack.cost}
                      </span>
                    </div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      <DiyPurifierCard
        effectiveAirData={effectiveAirData}
        showDiyGuide={showDiyGuide}
        setShowDiyGuide={setShowDiyGuide}
        roomSqFt={roomSqFt}
        setRoomSqFt={setRoomSqFt}
        roomAchStats={roomAchStats}
        askAiWithTopic={askAiWithTopic}
      />
    </div>
  );
}
