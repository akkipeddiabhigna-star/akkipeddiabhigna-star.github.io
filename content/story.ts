/**
 * "How I got here" — the story section on the home page.
 *
 * DRAFT: these paragraphs are assembled only from facts on the résumé so
 * nothing is invented. Rewrite them in your own voice — add the details only
 * you know (why finance, what made you switch, what you love about it).
 *
 * `collage` picks the visual that sits beside each chapter:
 *   - "photos": tilted polaroids from /public (use your own photos only)
 *   - "desk":   a drawn collage of work artifacts (no photos needed)
 *   - "models": a drawn collage of charts / signals
 */

export type StoryPhoto = { src: string; alt: string; caption?: string };

export type StoryChapter = {
  kicker: string;
  title: string;
  paragraphs: string[];
  collage: "photos" | "desk" | "models";
  photos?: StoryPhoto[];
};

export const story: StoryChapter[] = [
  {
    kicker: "2016 · Hyderabad",
    title: "Numbers first",
    paragraphs: [
      "I studied commerce at Osmania University in Hyderabad, then joined D. E. Shaw as a financial associate.",
      "Every week I analyzed 400+ companies' earnings and filings, and learned early that a model is only as good as the question behind it.",
    ],
    collage: "desk",
  },
  {
    kicker: "2018 – 2022 · D. E. Shaw",
    title: "From analyst to modeler",
    paragraphs: [
      "The questions kept getting bigger, and so did the data. I automated a keyword-based sentiment workflow over 10,000+ news articles, then moved into forecasting: global trade flows at 80% out-of-sample accuracy, and Singapore's exchange rate at ~97%.",
      "Six years in, I knew I wanted to go deeper on the modeling itself.",
    ],
    collage: "models",
  },
  {
    kicker: "Now · California",
    title: "Going all in on data science",
    paragraphs: [
      "So I came to UC San Diego for an M.S. in Business Analytics: churn, uplift, targeting, and agentic AI.",
      "My capstone shipped an agentic research pipeline for an investment fund, saving ~$96.7K a year in analyst time. Off the clock, you'll find me on a road trip, in a gallery, or on a coffee run.",
    ],
    collage: "photos",
    photos: [
      { src: "/world/photo-2.jpg", alt: "Standing in a meadow in Yosemite Valley with granite cliffs behind", caption: "Yosemite" },
      { src: "/world/photo-4.jpg", alt: "Smiling in a cap and sunglasses in front of desert badlands", caption: "Death Valley" },
      { src: "/world/photo-1.jpg", alt: "At an art gallery in front of a row of colorful paintings", caption: "Color theory" },
    ],
  },
];
