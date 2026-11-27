/**
 * Central profile content.
 * Everything personal lives here so copy can be edited without touching components.
 * Only facts drawn from Abhigna's resume are used — nothing is invented.
 */

export const profile = {
  name: "Abhigna Sharma Akkipeddi",
  shortName: "Abhigna Akkipeddi",
  role: "Data Scientist",
  location: "Irvine, California",
  availability: "Graduating Dec 2026 · Open to Data Scientist roles",

  // Hero
  heroLede:
    "I turn messy business questions into models people actually act on — churn, uplift, targeting, and agentic AI pipelines that reach a decision.",

  // Focus areas shown as the tilted "what I work on" card in the hero
  focus: ["Churn & retention", "Uplift modeling", "Next-product targeting", "Agentic AI pipelines"],

  // About — first person, specific, no filler
  about: [
    "I'm a data scientist finishing my M.S. in Business Analytics at UC San Diego, with six years before that as a financial and quantitative analyst at D. E. Shaw India.",
    "My work sits where statistics meets the P&L: forecasting models, churn and uplift modeling, response and next-product targeting, and — most recently — agentic AI pipelines that compress analyst workflows from hours to seconds.",
    "I care about the boring parts that make analysis trustworthy: clean pipelines, honest validation, and translating model output into a decision a stakeholder can defend.",
  ],

  // Homepage sidebar CTA — personal, not "get in touch" corporate copy
  ctaCaption: "I enjoy going on coffee runs",
  ctaLabel: "Let's grab coffee",

  // Contact
  email: "abhignaakki@outlook.com",
  phone: "(949) 449-5448",
  linkedin: "https://www.linkedin.com/in/abhignaakki",
  linkedinLabel: "linkedin.com/in/abhignaakki",
  resumeHref: "/Abhigna_Akkipeddi_Resume.pdf",

  // Numbers that are safe to feature (all sourced from the resume)
  headlineStats: [
    { value: "6+ yrs", label: "in quantitative & business analytics" },
    { value: "1M+", label: "subscribers modeled for churn & retention" },
    { value: "$96.7K", label: "annual analyst labor saved by an AI pipeline" },
  ],

  contactLede:
    "I'm looking for data science roles where the modeling actually reaches a decision. If that's the kind of team you're building, I'd like to talk.",
} as const;

export type Profile = typeof profile;
