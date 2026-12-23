/**
 * Case-study content.
 *
 * Ground rules for editing:
 *  - Every metric here is drawn from Abhigna's resume or the project READMEs.
 *    Do not add numbers that aren't backed by the source material.
 *  - `process`, `keyDecisions`, and `learned` are methodological reflections,
 *    not claimed business outcomes.
 *  - To add a project, copy one object, give it a unique `slug`, and it will
 *    automatically appear in Selected Work and get its own /work/[slug] page.
 */

export type Metric = {
  value: string;
  label: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Short line used on cards and as the page subtitle. */
  tagline: string;
  category: string;
  featured: boolean;
  timeframe: string;
  role: string;
  tech: string[];
  /** 1–2 sentence summary shown on the project card. */
  summary: string;
  /** Optional external links (live demo, code) shown on the case-study page. */
  links?: { label: string; href: string }[];
  /** Optional image in /public, shown at the top of the case study. */
  image?: { src: string; alt: string };

  problem: string;
  targetUser: string;
  roleDetail: string;
  process: { title: string; detail: string }[];
  keyDecisions: string[];
  result: string[];
  learned: string;
  metrics: Metric[];
};

export const projects: Project[] = [
  {
    slug: "gymshark-ai-pipeline",
    title: "An AI pipeline that vets influencers in a third of the time",
    tagline: "Agentic marketing pipeline · UC San Diego",
    category: "Agentic AI",
    featured: true,
    timeframe: "2025 · GenAI for Business",
    role: "AI / pipeline engineer",
    tech: ["Python", "FastMCP", "FastAPI", "Llama 4 Scout", "RAG", "VADER", "DeepEval"],
    links: [{ label: "Live demo", href: "https://gymshark-influencer-pipeline.vercel.app" }],
    summary:
      "An end-to-end pipeline of six orchestrated LLM skills that discovers fitness creators, scores brand fit, checks audience safety, and drafts outreach — with human approval kept in the loop.",
    problem:
      "We estimated that vetting a single influencer for a brand partnership takes a coordinator 80–135 minutes of manual work (about 107 on average): pulling channel stats, reading comments for red flags, judging brand fit, and writing outreach. That cost doesn't scale when you're screening creators every month.",
    targetUser:
      "A brand partnership manager who needs a defensible shortlist quickly, but who must stay accountable for every creator the brand associates with.",
    roleDetail:
      "I built the orchestration layer and the individual skills — the creator-scoring logic, the sentiment/brand-risk check, the retrieval-augmented outreach drafting, and the human review gates that sit between them.",
    process: [
      {
        title: "Decomposed the workflow into skills",
        detail:
          "Broke the marketer's job into six discrete, testable skills — scoring, sentiment/risk, outreach drafting, product briefing, campaign analytics, and a workflow that orchestrates them.",
      },
      {
        title: "Grounded the LLM in brand knowledge",
        detail:
          "Built a RAG layer over Gymshark brand and partnership documents so outreach and briefs stay on-brand instead of generic.",
      },
      {
        title: "Made audience safety measurable",
        detail:
          "Scored YouTube comment sentiment with VADER and rolled it up into a LOW / MEDIUM / HIGH brand-risk label per creator.",
      },
      {
        title: "Kept a human in the loop",
        detail:
          "Placed explicit review gates between skills so a person approves shortlists and messages before anything is sent — automation for speed, not for judgment.",
      },
      {
        title: "Wired it together with MCP + tests",
        detail:
          "Exposed the skills through FastMCP tool servers and covered the pipeline with a 50+ test suite plus DeepEval checks on the generated text.",
      },
    ],
    keyDecisions: [
      "Skills over a monolith: each step is independently testable and swappable, which made evaluation and debugging tractable.",
      "Human approval as a first-class step, not an afterthought — the pipeline is designed to be trusted, not just fast.",
      "Retrieval instead of fine-tuning, so brand voice could be updated by editing documents rather than retraining.",
    ],
    result: [
      "Cut estimated time per creator from ~107 to ~33 minutes (60–65% faster). Discovery, scoring and CRM records run automatically; the remaining time is the human review that the design deliberately keeps.",
      "Estimated ~£1,850 a month in labour savings, assuming 50 creators screened a month at £30/hour, before API costs.",
      "Six orchestrated skills covered by 50+ automated tests.",
    ],
    learned:
      "Agentic systems earn trust through structure, not cleverness. Splitting the work into small skills with explicit review gates made the output auditable — which matters far more to a stakeholder than shaving off the last second of latency.",
    metrics: [
      { value: "107 → 33 min", label: "est. time per creator" },
      { value: "~£1,850/mo", label: "est. labour savings" },
      { value: "6 skills", label: "orchestrated, 50+ tests" },
    ],
  },

  {
    slug: "s-mobile-churn",
    title: "Finding the subscribers worth saving",
    tagline: "Churn prediction & lifetime-value optimization",
    category: "Predictive modeling",
    featured: true,
    timeframe: "2025 · Customer Analytics",
    role: "Data scientist",
    tech: ["Python", "XGBoost", "Random Forest", "MLP", "Lift analysis"],
    summary:
      "Churn models across a 1M-subscriber base for a Singapore telecom, built to answer a sharper question than 'who will churn' — 'who is worth an intervention'.",
    image: { src: "/projects/smobile-clv.png", alt: "Customer lifetime value analysis for the S-Mobile churn project" },
    problem:
      "S-Mobile loses about 2% of subscribers every month. Predicting churn is only half the job; retention budgets are finite, so the real question is which at-risk customers are worth spending on.",
    targetUser:
      "A retention marketing team that has to decide, month to month, where a limited outreach budget produces the most saved revenue.",
    roleDetail:
      "I built and validated the churn models, then translated raw churn probabilities into a value-ranked retention plan the team could act on.",
    process: [
      {
        title: "Modeled on a balanced sample, evaluated on reality",
        detail:
          "Trained on a balanced ~39K-row sample, then scored against a 1M-subscriber sample reflecting the true 2% monthly churn rate — so lift estimates matched the real world.",
      },
      {
        title: "Compared model families",
        detail:
          "Benchmarked logistic, random forest, XGBoost, and a neural net (MLP) on discrimination and calibration, not just accuracy.",
      },
      {
        title: "Turned probability into priority",
        detail:
          "Used lift curves and expected customer lifetime value to rank customers by the payoff of intervening, not just by risk.",
      },
      {
        title: "Recommended targeted interventions",
        detail:
          "Mapped high-value, high-risk segments to specific retention actions the business could actually deploy.",
      },
    ],
    keyDecisions: [
      "Evaluate on the true 2% churn distribution, not the balanced training set — a model that looks great on balanced data can be useless at real base rates.",
      "Optimize for retained lifetime value, not raw churn accuracy, so the budget chases dollars rather than probabilities.",
      "Prefer a well-calibrated model over a marginally sharper but overconfident one.",
    ],
    result: [
      "Churn models validated to AUC of 0.75+ on the representative sample.",
      "Retention strategy projected to improve retention by 20%+ among targeted segments.",
      "Projected customer lifetime value increased by SGD 14M+ through value-ranked targeting.",
    ],
    learned:
      "The interesting decision usually isn't the model — it's the objective. Reframing the task from 'predict churn' to 'rank by retained lifetime value' changed which customers we'd contact and made the analysis defensible in budget terms.",
    metrics: [
      { value: "1M+", label: "subscribers scored" },
      { value: "AUC 0.75+", label: "validated discrimination" },
      { value: "SGD 14M+", label: "projected CLV uplift" },
    ],
  },

  {
    slug: "pentathlon-nptb",
    title: "One email, chosen for each customer",
    tagline: "Next-product-to-buy targeting",
    category: "Targeting & optimization",
    featured: true,
    timeframe: "2025 · Customer Analytics",
    role: "Data scientist",
    tech: ["Python", "XGBoost", "Expected-value modeling", "Gains curves"],
    summary:
      "For a multi-sport retailer, a model that picks the single best department email to send each customer — or none — by weighing purchase probability against expected order value.",
    problem:
      "Pentathlon can send one promotional email per customer across six sporting-goods departments. Blasting the same promo to everyone erodes both revenue and the customer relationship. Which department — if any — should each person hear about?",
    targetUser:
      "A CRM / lifecycle marketing team deciding the content of each outbound email to maximize revenue without over-mailing.",
    roleDetail:
      "I built the department-level response and order-size models and the expected-value logic that turns them into a single per-customer recommendation.",
    process: [
      {
        title: "Modeled response per department",
        detail:
          "Estimated each customer's purchase probability for all six departments using demographics and purchase history, benchmarked against a no-email control group.",
      },
      {
        title: "Modeled order size, not just clicks",
        detail:
          "Separately modeled expected order value so a likely-but-tiny purchase wouldn't outrank a rarer, larger one.",
      },
      {
        title: "Combined into expected profit",
        detail:
          "Multiplied probability by expected value per department and picked the argmax — including the option to send nothing.",
      },
      {
        title: "Validated the economics",
        detail:
          "Checked models with AUC, RMSE, and gains curves, then compared personalized targeting against uniform blasts using driver-based financial planning.",
      },
    ],
    keyDecisions: [
      "Separate the 'will they buy' and 'how much' questions, then recombine — a single blended score hides the trade-off that actually drives profit.",
      "Include 'send no email' as a real option, so the model can protect the relationship instead of always pushing a promo.",
      "Judge success by incremental profit over a control, not by open or click rates.",
    ],
    result: [
      "Scored 500K+ customer-promotion combinations end to end.",
      "Personalized targeting identified 8–12% incremental uplift over uniform strategies.",
      "Delivered a per-customer recommendation: best department, or none.",
    ],
    learned:
      "Personalization only pays when it's measured against the honest baseline — a control group and expected-value math kept the recommendation grounded in profit rather than the appearance of engagement.",
    metrics: [
      { value: "500K+", label: "customer-promo combinations" },
      { value: "8–12%", label: "incremental uplift vs. uniform" },
      { value: "6", label: "departments modeled + no-send" },
    ],
  },

  {
    slug: "intuit-quickbooks",
    title: "Spending the second mailing where it counts",
    tagline: "Direct-mail response modeling",
    category: "Response modeling",
    featured: false,
    timeframe: "2025 · Business Analytics",
    role: "Data scientist",
    tech: ["Python", "Logistic regression", "Response modeling", "Lift & ROI"],
    summary:
      "A response model for Intuit's QuickBooks upgrade campaign that picks the best wave-2 targets from ~800K non-respondents using what wave-1 taught us.",
    image: { src: "/projects/intuit-profit.png", alt: "Profit and lift analysis for the Intuit QuickBooks targeting project" },
    problem:
      "Intuit ran a first wave of upgrade mailers to 75,000 businesses. A second wave is expensive, and most of the ~800K remaining businesses won't respond. Who should get the wave-2 mailer so it pays for itself?",
    targetUser:
      "A direct-marketing team that has to justify the cost of a second mailing against expected incremental profit.",
    roleDetail:
      "I built and revised the wave-1 response model, engineered features from purchase and product-ownership history, and produced the scored wave-2 mailing list.",
    process: [
      {
        title: "Learned from wave-1 responders",
        detail:
          "Modeled response on the 75K sampled businesses using recency, order and dollar history, product ownership, and business flags.",
      },
      {
        title: "Engineered honest features",
        detail:
          "Built features from purchase history and product ownership while guarding against leakage that would inflate lift.",
      },
      {
        title: "Scored the non-respondent pool",
        detail:
          "Applied the model to the ~800K businesses that hadn't yet responded and ranked them by predicted response.",
      },
      {
        title: "Set the mailing cutoff by profit",
        detail:
          "Used lift and a break-even profit threshold to choose how deep into the ranked list to mail — then revisited it in a second pass to refine the targeting.",
      },
    ],
    keyDecisions: [
      "Choose the mailing depth from break-even economics, not a round-number percentile.",
      "Re-run the analysis end to end (the 'redux') to test whether extra features and alternative models actually moved profit — most vanity features didn't.",
      "Treat wave-1 non-response as information, not as a discard pile.",
    ],
    result: [
      "Produced a profit-ranked wave-2 mailing list from the ~800K non-respondent pool.",
      "Set the mailing cutoff at the point where expected profit peaks, rather than mailing everyone.",
      "A second revision confirmed the targeting held up under alternative modeling approaches.",
    ],
    learned:
      "Feature-count is not a virtue. The redux pass taught me to keep only the features that changed a decision — a smaller, well-understood model was easier to defend and no worse on profit.",
    metrics: [
      { value: "75K", label: "wave-1 businesses modeled" },
      { value: "~800K", label: "non-respondents scored" },
      { value: "Break-even", label: "profit-based mail cutoff" },
    ],
  },

  {
    slug: "creative-gaming-uplift",
    title: "Targeting the players you can actually persuade",
    tagline: "Uplift modeling on game telemetry",
    category: "Causal / uplift",
    featured: false,
    timeframe: "2025 · Business Analytics",
    role: "Data scientist",
    tech: ["Python", "Uplift modeling", "A/B experiment data", "Telemetry"],
    summary:
      "Uplift modeling for a mobile-game campaign that separates players who convert because of the ad from those who would have converted anyway.",
    problem:
      "Creative Gaming's 'Zalon' campaign showed ads to a randomized group of players. A standard response model would happily target people who'd buy with or without the ad — wasting spend. The real target is the persuadable player.",
    targetUser:
      "A growth / user-acquisition team that wants to spend ad budget only on players whose behavior the ad actually changes.",
    roleDetail:
      "I built the uplift model on the randomized experiment and used it to rank the 30K treatment group by true incremental effect.",
    process: [
      {
        title: "Anchored on a randomized experiment",
        detail:
          "Used the ad-exposed treatment group, an organic control, and a random subsample to estimate causal effect rather than correlation.",
      },
      {
        title: "Modeled incremental response",
        detail:
          "Estimated uplift from gameplay behavior — level, days played, friends, badges — plus in-app purchases and device signals.",
      },
      {
        title: "Ranked by persuadability",
        detail:
          "Scored players by their estimated treatment effect, surfacing the persuadable segment and setting aside sure-things and lost causes.",
      },
      {
        title: "Recommended who to target",
        detail:
          "Translated uplift scores into a targeting rule for the 30K treatment group.",
      },
    ],
    keyDecisions: [
      "Model the treatment effect, not the outcome — targeting on raw conversion probability would burn budget on players who'd convert anyway.",
      "Lean on the randomized design so the uplift estimate has a causal footing.",
      "Explicitly de-prioritize both certain converters and hopeless cases.",
    ],
    result: [
      "Isolated the persuadable segment within the 30K randomized treatment group.",
      "Ranked players by estimated incremental effect rather than raw conversion likelihood.",
      "Framed targeting as a causal question, so spend concentrates where the ad changes behavior.",
    ],
    learned:
      "Prediction and persuasion are different objectives. Uplift modeling made that concrete for me — the highest-probability converters are often the worst people to spend on.",
    metrics: [
      { value: "30K", label: "randomized treatment group" },
      { value: "Uplift", label: "vs. raw response modeling" },
      { value: "Causal", label: "grounded in a randomized test" },
    ],
  },

  {
    slug: "fitech-offer-design",
    title: "Designing a credit-card offer that converts",
    tagline: "Experimental offer optimization",
    category: "Experimentation",
    featured: false,
    timeframe: "2025 · Business Analytics",
    role: "Data scientist",
    tech: ["Python", "A/B experiment design", "Response-rate modeling"],
    summary:
      "A two-round mailing experiment analyzed to find the credit-card offer configuration — APR, fee, rate type — that maximizes response across credit-score segments.",
    image: { src: "/projects/fitech-heatmap.png", alt: "Round-1 response-rate heatmap by offer attributes for the FiTech project" },
    problem:
      "FiTech can vary an offer's APR, whether the rate is fixed or variable, and the annual fee. Each combination performs differently across credit-score tiers, and testing at full scale is costly. Which offer should scale in round two?",
    targetUser:
      "A product-marketing team deciding which single offer design to put behind a large-scale mailing budget.",
    roleDetail:
      "I analyzed the round-1 experiment, modeled response by offer attributes and credit tier, and recommended the round-2 configuration.",
    process: [
      {
        title: "Read the experiment as a factorial design",
        detail:
          "Treated APR (14.9% vs 19.8%), fixed vs variable rate, and $0 vs $20 annual fee as factors crossed with credit-score segments.",
      },
      {
        title: "Estimated response by cell",
        detail:
          "Built response-rate estimates for each offer-by-segment cell and visualized them as a heatmap to expose interactions.",
      },
      {
        title: "Compared modeling approaches",
        detail:
          "Weighed raw cell response rates against a model-based estimate to decide which generalized better to round two.",
      },
      {
        title: "Recommended the offer to scale",
        detail:
          "Chose the configuration with the best expected response at round-two volumes, segment by segment.",
      },
    ],
    keyDecisions: [
      "Look for interactions, not just main effects — the best APR depended on the credit tier and fee.",
      "Prefer the approach that generalizes to round-two scale over the one that best fit round-one noise.",
      "Recommend a single offer to scale rather than hedging across many.",
    ],
    result: [
      "Mapped response rates across every offer-by-segment cell from round one.",
      "Identified the offer configuration with the strongest expected response to carry into round two.",
      "Grounded the recommendation in experimental evidence rather than intuition.",
    ],
    learned:
      "Averages lie in experiments with interactions. Breaking response down by segment and offer attribute — and picking the approach that generalizes rather than overfits — is what separated a real recommendation from a lucky one.",
    metrics: [
      { value: "2 rounds", label: "of experimental mailing" },
      { value: "3 × attributes", label: "APR, rate type, fee" },
      { value: "By segment", label: "response modeled per tier" },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
