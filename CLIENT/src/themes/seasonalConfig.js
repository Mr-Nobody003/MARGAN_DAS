/**
 * Seasonal & Occasion Theme Registry
 * -----------------------------------
 * Set DEFAULT_THEME_MODE to "auto" to pick themes automatically by date,
 * or force a specific theme id (e.g., "christmas", "halloween", "default").
 *
 * To add a new occasion theme:
 * 1. Add an entry to SEASONAL_THEMES with a unique `id`.
 * 2. Specify `months` (1 = Jan ... 12 = Dec) and optional `dayRange: [start, end]`.
 * 3. Configure `ambientTop`, `ambientBottom`, and `particle` settings.
 */

export const DEFAULT_THEME_MODE = "auto";

export const SEASONAL_THEMES = {
  default: {
    id: "default",
    name: "Cyber Teal",
    emoji: "⚡",
    badgeText: null,
    ambientTop: "rgba(20, 184, 166, 0.08)",
    ambientBottom: "rgba(99, 102, 241, 0.06)",
    accentHex: "#2dd4bf",
    particle: null,
  },
  christmas: {
    id: "christmas",
    name: "Christmas",
    emoji: "❄️",
    badgeText: "Merry Christmas · Snowfall Mode",
    months: [12],
    ambientTop: "rgba(56, 189, 248, 0.12)",
    ambientBottom: "rgba(239, 68, 68, 0.07)",
    accentHex: "#7dd3fc",
    festiveLights: ["#ef4444", "#22c55e", "#facc15", "#38bdf8", "#f472b6"],
    particle: {
      type: "snow",
      count: 75,
      colors: ["rgba(255, 255, 255, 0.85)", "rgba(186, 230, 253, 0.8)", "rgba(153, 246, 228, 0.7)"],
    },
  },
  newyear: {
    id: "newyear",
    name: "New Year",
    emoji: "🎆",
    badgeText: "Happy New Year!",
    months: [1],
    dayRange: [1, 10],
    ambientTop: "rgba(250, 204, 21, 0.1)",
    ambientBottom: "rgba(45, 212, 191, 0.08)",
    accentHex: "#facc15",
    particle: {
      type: "sparkle",
      count: 60,
      colors: ["#facc15", "#2dd4bf", "#38bdf8", "#f472b6", "#ffffff"],
    },
  },
  spring: {
    id: "spring",
    name: "Spring Blossom",
    emoji: "🌸",
    badgeText: "Spring Bloom",
    months: [3, 4],
    ambientTop: "rgba(244, 114, 182, 0.09)",
    ambientBottom: "rgba(45, 212, 191, 0.07)",
    accentHex: "#f472b6",
    particle: {
      type: "petals",
      count: 42,
      colors: ["rgba(249, 168, 212, 0.75)", "rgba(244, 114, 182, 0.65)", "rgba(253, 242, 248, 0.65)"],
    },
  },
  halloween: {
    id: "halloween",
    name: "Halloween",
    emoji: "🎃",
    badgeText: "Spooky Season",
    months: [10],
    ambientTop: "rgba(249, 115, 22, 0.12)",
    ambientBottom: "rgba(139, 92, 246, 0.11)",
    accentHex: "#fb923c",
    particle: {
      type: "halloween",
      count: 48,
      colors: ["rgba(251, 146, 60, 0.75)", "rgba(167, 139, 250, 0.7)", "rgba(248, 113, 113, 0.65)"],
    },
  },
  diwali: {
    id: "diwali",
    name: "Diwali / Festival of Lights",
    emoji: "🪔",
    badgeText: "Festival of Lights",
    months: [11],
    ambientTop: "rgba(245, 158, 11, 0.12)",
    ambientBottom: "rgba(234, 88, 12, 0.08)",
    accentHex: "#fbbf24",
    particle: {
      type: "embers",
      count: 55,
      colors: ["rgba(251, 191, 36, 0.8)", "rgba(251, 146, 60, 0.75)", "rgba(253, 224, 71, 0.7)"],
    },
  },
};

export function resolveAutoTheme(date = new Date()) {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const matches = Object.values(SEASONAL_THEMES).filter((theme) => {
    if (!theme.months || !theme.months.includes(month)) return false;
    if (theme.dayRange) {
      return day >= theme.dayRange[0] && day <= theme.dayRange[1];
    }
    return true;
  });

  // Prefer dayRange-specific themes before full-month themes
  matches.sort((a, b) => (b.dayRange ? 1 : 0) - (a.dayRange ? 1 : 0));
  return matches[0] || SEASONAL_THEMES.default;
}

export function getThemeByMode(mode = DEFAULT_THEME_MODE) {
  if (!mode || mode === "auto") {
    return resolveAutoTheme();
  }
  return SEASONAL_THEMES[mode] || SEASONAL_THEMES.default;
}

