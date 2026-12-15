/**
 * Leadership — shown near the bottom of the home page, after the story.
 * `line` is optional; leave it out to show only the title and organization.
 */

export type LeadershipRole = {
  title: string;
  org: string;
  line?: string;
};

export const leadership: LeadershipRole[] = [
  {
    title: "President",
    org: "Rady Data Analytics Club, UC San Diego",
    line: "Lead the club's quarterly planning, from industry speaker events to the kickoff of the mentorship program.",
  },
  {
    title: "Mentor to new associates",
    org: "D. E. Shaw India",
    line: "Designed a structured onboarding program for new recruits, halving ramp-up time from 8 to 4 weeks, and mentored 4 new analysts through hands-on project support.",
  },
];
