import React, { useMemo } from "react";
import { CheckCircle2, Copy } from "lucide-react";
import { useAirPulse } from "../../context/AirPulseContext.jsx";
import { buildWhatsAppBroadcasts } from "../../utils/metrics.js";
import { sanitizeText } from "../../utils/security.js";
import WhatsAppLink from "../common/WhatsAppLink.jsx";

const RWA_PLEDGE_ITEMS = [
  { key: "guardHeaters", label: "Guard Electric Heaters" },
  { key: "dampMopping", label: "Corridor Geela Pocha" },
  { key: "noLeafBurning", label: "Ban Leaf/Trash Fires" },
  { key: "noIdling", label: "No-Idling Gate Zone" }
];

/**
 * Community Hub, RWA Collective Impact Calculator & WhatsApp Broadcasts Tab.
 */
export default function CommunityTab() {
  const {
    city,
    effectiveAirData,
    aqiCategory,
    safestWindowLabel,
    metrics,
    societyName,
    setSocietyName,
    flatCount,
    setFlatCount,
    rwaPledges,
    setRwaPledges,
    rwaMetrics,
    copiedKey,
    copyToClipboard
  } = useAirPulse();
  const broadcasts = useMemo(
    () =>
      buildWhatsAppBroadcasts({
        societyName,
        flatCount,
        city,
        effectiveAirData,
        aqiCategory,
        rwaPledges,
        rwaMetrics,
        metrics,
        safestWindowLabel
      }),
    [
      societyName,
      flatCount,
      city,
      effectiveAirData,
      aqiCategory,
      rwaPledges,
      rwaMetrics,
      metrics,
      safestWindowLabel
    ]
  );

  return (
    <div id="panel-whatsapp" role="tabpanel" aria-label="Community" className="space-y-6 animate-fadeIn">
      <div className="p-6 md:p-8 rounded-3xl bg-[#FFFDF9] border border-stone-200 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-stone-200">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-orange-700 font-bold">
              Neighborhood Multiplier Engine
            </span>
            <h2 className="font-display font-extrabold text-lg text-stone-900 mt-0.5">
              Community &amp; RWA Collective Impact Calculator
            </h2>
            <p className="text-xs text-stone-700">
              See how mobilizing your apartment society multiplies individual clean-air choices
            </p>
          </div>
          <div>
            <label htmlFor="community-society-name" className="sr-only">
              Society or RWA Name
            </label>
            <input
              id="community-society-name"
              type="text"
              maxLength={80}
              value={societyName}
              onChange={(e) => setSocietyName(sanitizeText(e.target.value, 80))}
              placeholder="Enter Society / RWA Name"
              className="text-xs px-3.5 py-2 bg-stone-100 border border-stone-200 rounded-xl text-stone-900 placeholder-stone-500 outline-none focus:border-orange-600 w-full md:w-60"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <label htmlFor="community-flats-slider" className="text-stone-800 font-semibold">
                  Participating Households / Flats
                </label>
                <span className="font-mono font-black text-orange-700 text-sm">
                  {flatCount} Flats (~{rwaMetrics.gates} Gate{rwaMetrics.gates > 1 ? "s" : ""})
                </span>
              </div>
              <input
                id="community-flats-slider"
                type="range"
                min="1"
                max="200"
                aria-valuetext={`${flatCount} flats`}
                value={flatCount}
                onChange={(e) => setFlatCount(Number(e.target.value))}
                className="w-full accent-orange-700 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-2" role="group" aria-label="RWA society pledges">
              {RWA_PLEDGE_ITEMS.map((pledge) => {
                const active = !!rwaPledges[pledge.key];
                return (
                  <button
                    key={pledge.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      setRwaPledges((prev) => ({ ...prev, [pledge.key]: !prev[pledge.key] }))
                    }
                    className={`p-2.5 rounded-xl text-xs font-semibold border text-left flex items-center gap-2 transition-all cursor-pointer ${
                      active
                        ? "bg-orange-100 border-orange-600 text-stone-900"
                        : "bg-[#FFFDF9] border-stone-200 text-stone-700"
                    }`}
                  >
                    <CheckCircle2
                      size={14}
                      aria-hidden="true"
                      className={active ? "text-teal-700 shrink-0" : "text-stone-600 shrink-0"}
                    />
                    <span>{pledge.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-teal-50 border border-stone-200">
              <span className="text-[11px] font-mono text-teal-800 uppercase block">
                PM2.5 Emissions Prevented
              </span>
              <span className="font-mono font-black text-2xl text-teal-700 block my-1">
                {rwaMetrics.totalPmSavedKgMonth} kg
              </span>
              <span className="text-xs text-stone-700">per winter month</span>
            </div>
            <div className="p-4 rounded-2xl bg-teal-50 border border-stone-200">
              <span className="text-[11px] font-mono text-teal-800 uppercase block">
                CO₂ Emissions Avoided
              </span>
              <span className="font-mono font-black text-2xl text-teal-800 block my-1">
                {rwaMetrics.co2SavedKgMonth} kg
              </span>
              <span className="text-xs text-stone-700">collective monthly cut</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-stone-200">
              <span className="text-[11px] font-mono text-stone-700 uppercase block">
                Clean-Air Person-Days
              </span>
              <span className="font-mono font-black text-2xl text-stone-900 block my-1">
                {rwaMetrics.cleanAirPersonDays.toLocaleString()}
              </span>
              <span className="text-xs text-stone-700">safer breathing days/mo</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-stone-200">
              <span className="text-[11px] font-mono text-stone-700 uppercase block">
                Clinic Visits Averted
              </span>
              <span className="font-mono font-black text-2xl text-amber-700 block my-1">
                ~{rwaMetrics.doctorVisitsAverted}
              </span>
              <span className="text-xs text-stone-700">pediatric/senior episodes</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-8 rounded-3xl bg-[#FFFDF9] border border-stone-200 space-y-5">
        <div>
          <h2 className="font-display font-extrabold text-lg text-stone-900">
            1-Tap WhatsApp Society &amp; Family Broadcasts
          </h2>
          <p className="text-xs text-stone-700 mt-0.5">
            Auto-populated with {societyName}, {city.name} AQI ({effectiveAirData.aqi}), and your calculated community impact
          </p>
        </div>

        <div className="space-y-4">
          {broadcasts.map((item) => (
            <div
              key={item.id}
              className="p-4 md:p-5 rounded-2xl bg-[#FFFDF9] border border-stone-200 space-y-3"
            >
              <div>
                <h3 className="text-xs font-bold text-stone-900">{item.title}</h3>
                <p className="text-xs text-stone-700">{item.purpose}</p>
              </div>

              <div className="p-3.5 bg-stone-100 rounded-xl border border-stone-200 text-xs font-mono text-stone-800 whitespace-pre-line leading-relaxed max-h-40 overflow-y-auto">
                {item.text}
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => copyToClipboard(item.id, item.text)}
                  className="flex-1 py-2 px-3 bg-stone-100 hover:bg-stone-200 text-stone-900 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 border border-stone-200 cursor-pointer"
                >
                  {copiedKey === item.id ? (
                    <>
                      <CheckCircle2 size={13} className="text-teal-700" aria-hidden="true" />
                      <span>Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>

                <WhatsAppLink
                  text={item.text}
                  label="Send on WhatsApp"
                  className="text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
