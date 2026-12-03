/**
 * Experience, capabilities, and education.
 * All entries are sourced directly from Abhigna's resume.
 */

export type Role = {
  company: string;
  title: string;
  period: string;
  location: string;
  points: string[];
};

export const experience: Role[] = [
  {
    company: "Gramercy Investments",
    title: "AI Engineer — Capstone Project",
    period: "Apr 2026 – Jun 2026",
    location: "Remote, USA",
    points: [
      "Designed and deployed an agentic AI pipeline automating sovereign research workflows across 6 countries, saving roughly $96.7K annually in analyst labor, by orchestrating multi-source data ingestion, confidence-weighted scoring, and reproducible schema documentation for an investment-fund client.",
      "Engineered an evaluation framework for AI-generated research across 6 sovereigns and 64 metrics — reaching 95%+ data coverage and 5/6 archetype-aligned signals — with a tiered confidence-scoring system that auto-filters low-quality sources and validates outputs against published consensus views.",
    ],
  },
  {
    company: "D. E. Shaw India",
    title: "Senior Financial Analyst — Quantitative Research & Forecasting",
    period: "Jul 2020 – Oct 2022",
    location: "Hyderabad, India",
    points: [
      "Designed, built, and validated regression and time-series forecasting models in Python for global trade flows across Asia, LatAm, and EMEA, reaching 80% out-of-sample accuracy through backtesting and model validation.",
      "Built scalable Python and SQL pipelines to ingest, clean, and transform SEC 13F holdings and market data, automating validation and cutting reporting cycle time by 40%.",
      "Built Power BI dashboards tracking $10B+ in portfolio exposures, communicating model output to technical and non-technical stakeholders.",
      "Engineered centralized financial datasets — 2,000+ securities and 25,000+ parameters across 30+ countries — improving data integrity for forecasting and risk analysis.",
    ],
  },
  {
    company: "D. E. Shaw India",
    title: "Analyst — Market Intelligence & Data Analytics",
    period: "Aug 2018 – Jul 2020",
    location: "Hyderabad, India",
    points: [
      "Analyzed 10,000+ financial news articles with Python and Excel to extract sentiment signals and surface trends, risks, and competitive patterns.",
      "Partnered with 5+ senior stakeholders to translate business questions into analytical frameworks and Power BI dashboards.",
      "Wrote Python automation for data validation and reporting, eliminating 480+ hours of manual work annually.",
    ],
  },
  {
    company: "D. E. Shaw India",
    title: "Financial Associate — Strategic Financial Analysis",
    period: "Apr 2016 – Jul 2018",
    location: "Hyderabad, India",
    points: [
      "Ran structured analysis of 40+ companies weekly and built financial-statement models in Excel and Python for scenario-based evaluation.",
    ],
  },
];

export const education = [
  {
    school: "University of California, San Diego",
    degree: "M.S. in Business Analytics",
    detail: "GPA 3.87 / 4.0 · Dec 2026",
    coursework: "Business Analytics · Customer Analytics · GenAI for Business · Machine Learning",
  },
  {
    school: "Osmania University",
    degree: "Bachelor of Commerce",
    detail: "GPA 3.7 / 4.0 · Hyderabad, India",
    coursework: "",
  },
];

export type Capability = {
  title: string;
  detail: string;
  tools: string[];
};

export const capabilities: Capability[] = [
  {
    title: "Predictive & causal modeling",
    detail:
      "Churn, response, uplift, and next-product models — chosen and validated for the decision they support, not just for accuracy.",
    tools: ["XGBoost", "Random Forest", "Neural nets", "Uplift modeling", "Lift & gains curves"],
  },
  {
    title: "Agentic AI & LLM pipelines",
    detail:
      "End-to-end LLM workflows with retrieval, tool servers, evaluation, and human-in-the-loop review gates.",
    tools: ["Python", "FastMCP", "FastAPI", "RAG", "LLM APIs", "DeepEval"],
  },
  {
    title: "Data engineering & pipelines",
    detail:
      "ETL, warehouse modeling, materialized views, and automated data-quality checks that keep analytics trustworthy.",
    tools: ["Snowflake SQL", "Python", "Data validation", "ETL"],
  },
  {
    title: "Experimentation & analytics",
    detail:
      "A/B and factorial experiment design, segmentation, and expected-value analysis tied back to business KPIs.",
    tools: ["A/B testing", "Segmentation", "Financial modeling", "EDA"],
  },
  {
    title: "Reporting & data storytelling",
    detail:
      "Dashboards and narratives that get technical and non-technical stakeholders to the same decision.",
    tools: ["Power BI", "Tableau", "Excel", "Stakeholder management"],
  },
];
