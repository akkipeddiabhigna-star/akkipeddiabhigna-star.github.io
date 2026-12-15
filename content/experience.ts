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
    title: "Senior Data Analyst — Quantitative Research & Forecasting",
    period: "Jul 2020 – Oct 2022",
    location: "Hyderabad, India",
    points: [
      "Developed Python regression and time-series models forecasting trade flows for 35+ countries across Asia, LatAm, and EMEA, testing 20+ drivers such as commodity prices via EDA and multivariate analysis to select the top 5; back-tested to ~80% out-of-sample accuracy, feeding FX forecasts for macro traders.",
      "Built econometric models forecasting cross-border FX flows for Japan and Canada from domestic and foreign securities purchases, reaching 90% forecast accuracy.",
      "Built a centralized SQL database tracking 37 AQR funds with automated validation across SEC filings, Bloomberg, and manager disclosures, cutting monthly reconciliation from 74 to 37 hours.",
      "Consolidated and transformed 25,000+ macro variables spanning 20+ years of historical market data into structured analytical datasets using SQL, Python, and Bloomberg Terminal, enabling macro risk evaluation by traders.",
      "Led a 3-member team to redesign associate training, halving onboarding from 8 to 4 weeks; mentored 4 new analysts on forecasting models.",
    ],
  },
  {
    company: "D. E. Shaw India",
    title: "Data Analyst — Market Intelligence & Data Analytics",
    period: "Aug 2018 – Jul 2020",
    location: "Hyderabad, India",
    points: [
      "Automated a news-monitoring workflow with keyword-based classification and sentiment tagging across 10,000+ articles, feeding daily Power BI insights and cutting manual effort 85% (40 to 6 hrs/month).",
      "Selected and validated an AI market-intelligence platform (Signal AI) by defining coverage criteria and testing output accuracy, cutting daily newsletter production time 75% (3 hrs to 45 min).",
      "Led a 5-member team building a competitive intelligence product (30 hedge funds, 11 dimensions) for the COO office and firm leadership.",
    ],
  },
  {
    company: "D. E. Shaw India",
    title: "Financial Associate — Strategic Financial Analysis",
    period: "Apr 2016 – Jul 2018",
    location: "Hyderabad, India",
    points: [
      "Analyzed earnings, management successions, and SEC filings for 400+ companies weekly, identifying trading signals that supported 4 algorithmic trading models for the Quantitative Equities group.",
      "Built financial statement models in Excel and Python from SEC filings for trend analysis and peer benchmarking, feeding multiple quantitative equity trading models.",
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
