/**
 * Skills, education & honors — shown in the dark "Skills, education & leadership"
 * section near the bottom of the home page. Only items backed by the résumé.
 */

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "Technical",
    items: [
      "Python (Pandas, NumPy, Scikit-learn)",
      "SQL",
      "Snowflake SQL",
      "Power BI",
      "Tableau",
      "Excel",
      "FastAPI",
      "FastMCP",
      "Jira",
      "Confluence",
      "Microsoft 365",
    ],
  },
  {
    title: "Analysis",
    items: [
      "Predictive Modeling",
      "Machine Learning",
      "A/B Testing",
      "Customer Segmentation",
      "Churn & CLV",
      "Uplift Modeling",
      "Forecasting",
      "Hypothesis Testing",
      "EDA",
      "NLP & Sentiment",
      "RAG & LLM Pipelines",
      "Data Validation",
      "Competitor Analysis",
      "Data Storytelling",
    ],
  },
  {
    title: "Soft skills",
    items: [
      "Stakeholder Management",
      "Cross-functional Collaboration",
      "Requirements Gathering",
      "Project Coordination",
      "Mentoring",
    ],
  },
];

export const degrees: { title: string; school: string; honor?: string }[] = [
  {
    title: "MS Business Analytics",
    school: "UC San Diego, Rady School of Management · Expected December 2026",
    honor: "Beta Gamma Sigma Honors · top 20%",
  },
  {
    title: "Bachelor of Commerce",
    school: "Osmania University, Hyderabad, India · 2016",
  },
];
