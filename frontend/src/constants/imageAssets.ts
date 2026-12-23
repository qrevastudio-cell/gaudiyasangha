/**
 * Central Image Asset Configuration
 *
 * Replace empty strings with approved client photographs placed under
 * `frontend/public/assets/images/...` (e.g. "/assets/images/hero/mayapur.webp").
 * Components must never hardcode image paths directly.
 */
export const imageAssets = {
  brand: {
    emblem: "",
  },

  homepage: {
    heroBackground: "",
    sacredBeginning: "",
    introductionFeature: "",
    closingSection: "",
  },

  mission: {
    missionBackground: "",
    communityImage: "",
  },

  tradition: {
    traditionHero: "",
    historicalLegacy: "",
  },

  philosophy: {
    philosophyBackground: "",
    scriptureVisual: "",
  },

  goswamis: {
    groupPortrait: "",
    rupaGoswami: "",
    sanatanGoswami: "",
    jivaGoswami: "",
    raghunathDas: "",
    raghunathBhatta: "",
    gopalaBhatta: "",
  },

  sacredCentres: {
    mayapur: "",
    vrindavan: "",
    bankura: "",
    centreFour: "",
    centreFive: "",
    centreSix: "",
    sacredJourney: "",
  },

  branches: {
    branchDirectoryHero: "",
    branchMapBackground: "",
  },

  activities: {
    dailyWorship: "",
    prasadamDistribution: "",
    scriptureStudy: "",
    communityService: "",
  },

  festivals: {
    janmashtami: "",
    gauraPurnima: "",
    kartik: "",
  },

  seva: {
    sevaBackground: "",
    annaDaan: "",
    communityService: "",
  },
} as const;
