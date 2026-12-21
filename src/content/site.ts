/** Profile, links, and short copy. Edit here to change text across the site. */

export const site = {
  name: "Deepak Bansal",
  role: "Full-stack & AI Engineer",
  location: "New Delhi, India",
  availability: "Open to contract lead, staff, and principal roles",
  /** Set NEXT_PUBLIC_SITE_URL in production so social previews resolve. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: "Deepak Bansal — Full-stack & AI Engineer",
  description:
    "Deepak Bansal builds AI products and the systems behind them: agents, data pipelines, and the cloud platforms that run them.",

  intro:
    "I build AI products and the systems behind them, from data pipelines to cloud platforms.",

  resume: { href: "/Deepak-Bansal-Resume.pdf", downloadName: "Deepak-Bansal-Resume.pdf" },

  links: {
    email: "dpkbansal28@yahoo.com",
    linkedin: "https://www.linkedin.com/in/dpk2877/",
    github: "https://github.com/Dpk28",
  },

  stats: [
    { value: "11+", label: "years in engineering" },
    { value: "4+", label: "hackathon wins" },
  ],

  about:
    "I’ve worked with US companies as a founding engineer and VP of Engineering. I mentor engineers through design reviews, hands-on coding and technical workshops.",
} as const;

export const nav = [
  { href: "/#home", label: "Home" },
  { href: "/#work", label: "Work" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#achievements", label: "Awards" },
] as const;
