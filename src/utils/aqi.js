/**
 * US-EPA AQI categorization, GRAP stage mapping, and protective advice helper.
 * @module utils/aqi
 */

const AQI_BANDS = [
  {
    max: 50,
    status: "Good",
    label: "Saaf (Good)",
    badgeColor: "bg-emerald-500",
    glowColor: "rgba(16, 185, 129, 0.4)",
    ringTextClass: "text-teal-700",
    badgeBorderClass: "border-teal-300 text-teal-800",
    grap: "Standard Safe",
    summary: "Air quality is pristine and poses virtually no health risk.",
    walkVerdict: "Safe",
    walkVerdictColor: "text-teal-800 bg-teal-50 border-teal-300",
    walk: "Safe for all outdoor workouts & runs",
    schoolVerdict: "Safe",
    schoolVerdictColor: "text-teal-800 bg-teal-50 border-teal-300",
    school: "Normal outdoor playtime allowed",
    windowsVerdict: "Open All Day",
    windowsVerdictColor: "text-teal-800 bg-teal-50 border-teal-300",
    windows: "Safe to keep windows open throughout the day",
    purifierSpeed: "Eco Mode",
    mask: "No mask required"
  },
  {
    max: 100,
    status: "Moderate",
    label: "Theek (Moderate)",
    badgeColor: "bg-amber-500",
    glowColor: "rgba(245, 158, 11, 0.4)",
    ringTextClass: "text-amber-700",
    badgeBorderClass: "border-amber-300 text-amber-800",
    grap: "Advisory Level",
    summary: "Acceptable quality; sensitive individuals may experience mild throat tickle.",
    walkVerdict: "Caution",
    walkVerdictColor: "text-amber-800 bg-amber-50 border-amber-300",
    walk: "Safe for general public; asthmatics take caution",
    schoolVerdict: "Normal",
    schoolVerdictColor: "text-amber-800 bg-amber-50 border-amber-300",
    school: "Regular school sports acceptable",
    windowsVerdict: "Midday Window",
    windowsVerdictColor: "text-amber-800 bg-amber-50 border-amber-300",
    windows: "Best to ventilate between 12 PM - 3 PM",
    purifierSpeed: "Low / Auto",
    mask: "Optional for sensitive groups"
  },
  {
    max: 200,
    status: "Poor",
    label: "Kharab (Poor)",
    badgeColor: "bg-orange-500",
    glowColor: "rgba(249, 115, 22, 0.4)",
    ringTextClass: "text-orange-700",
    badgeBorderClass: "border-orange-300 text-orange-800",
    grap: "GRAP Stage I",
    summary: "Breathing discomfort to people with lung/heart conditions and children.",
    walkVerdict: "Restricted",
    walkVerdictColor: "text-orange-800 bg-orange-50 border-orange-300",
    walk: "Avoid intense outdoor jogging or cycling",
    schoolVerdict: "Restricted",
    schoolVerdictColor: "text-orange-800 bg-orange-50 border-orange-300",
    school: "Curtail prolonged outdoor assemblies",
    windowsVerdict: "12 PM - 3 PM",
    windowsVerdictColor: "text-orange-800 bg-orange-50 border-orange-300",
    windows: "Open only during peak sunlight (12 PM - 3 PM)",
    purifierSpeed: "Medium",
    mask: "N95 recommended for commute"
  },
  {
    max: 300,
    status: "Very Poor",
    label: "Bahut Kharab (Very Poor)",
    badgeColor: "bg-red-500",
    glowColor: "rgba(239, 68, 68, 0.4)",
    ringTextClass: "text-red-700",
    badgeBorderClass: "border-red-300 text-red-800",
    grap: "GRAP Stage II",
    summary: "Respiratory illness on prolonged exposure. Significant cardiovascular load.",
    walkVerdict: "Avoid",
    walkVerdictColor: "text-red-800 bg-red-50 border-red-300",
    walk: "Strictly avoid morning garden runs",
    schoolVerdict: "N95 Mandatory",
    schoolVerdictColor: "text-red-800 bg-red-50 border-red-300",
    school: "Ensure tight-fit N95 for bus transit",
    windowsVerdict: "Keep Sealed",
    windowsVerdictColor: "text-red-800 bg-red-50 border-red-300",
    windows: "Keep doors shut; ground inversion trapped",
    purifierSpeed: "High Speed",
    mask: "N95 / FFP2 mandatory"
  },
  {
    max: Infinity,
    status: "Severe / Hazardous",
    label: "Khatarnak (Hazardous)",
    badgeColor: "bg-rose-700",
    glowColor: "rgba(168, 85, 247, 0.5)",
    ringTextClass: "text-teal-800",
    badgeBorderClass: "border-teal-300 text-teal-800",
    grap: "GRAP Stage IV Emergency",
    summary: "Health emergency. High toxic micro-particle density; immediate lung irritation.",
    walkVerdict: "Strictly Avoid",
    walkVerdictColor: "text-rose-900 bg-rose-50 border-rose-300",
    walk: "Do not exercise outside; walk in indoor hallways",
    schoolVerdict: "Stay Indoors",
    schoolVerdictColor: "text-rose-900 bg-rose-50 border-rose-300",
    school: "Recommend school online classes; seal bus windows",
    windowsVerdict: "Tightly Sealed",
    windowsVerdictColor: "text-rose-900 bg-rose-50 border-rose-300",
    windows: "Seal gaps with foam tape; do not open",
    purifierSpeed: "Turbo / Max",
    mask: "Certified tight-seal N95/FFP3"
  }
];

/**
 * Compute AQI severity category, styling tokens, and protective verdicts.
 * @param {number} rawAqi
 * @returns {object}
 */
export function getAQICategory(rawAqi) {
  const aqi = Number.isFinite(Number(rawAqi)) ? Math.max(0, Number(rawAqi)) : 0;
  return AQI_BANDS.find((band) => aqi <= band.max) || AQI_BANDS[AQI_BANDS.length - 1];
}
