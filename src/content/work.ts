export type WorkItem = {
  slug: string;
  title: string;
  clientLabel: string;
  year: string;
  sector: string;
  services: string[];
  summary: string;
  image: { src: string; alt: string };
  problem: string;
  approach: string;
  result: string;
  tech: string[];
  sample: true;
};

export const workIntro = {
  eyebrow: "Work",
  title: "Sample case studies, clearly labelled.",
  body: "These projects are placeholders so the pages can be designed and tested. Replace them with real work. Do not publish invented client names.",
};

export const workFilters = [
  { id: "all", label: "All" },
  { id: "websites", label: "Websites" },
  { id: "apps", label: "Apps" },
  { id: "operations", label: "Operations" },
] as const;

export const workItems: WorkItem[] = [
  {
    slug: "sample-clinic-site",
    title: "A calmer public site for a local clinic",
    clientLabel: "Sample client",
    year: "Sample",
    sector: "websites",
    services: ["Website and web app development", "UI/UX design"],
    summary:
      "A labelled sample: a clinic needed a site families could read on a phone, with hours, services and a simple way to get in touch.",
    image: {
      src: "/images/work-01.jpg",
      alt: "Placeholder image for a sample clinic website case study.",
    },
    problem:
      "The old pages were hard to read on a phone. Important details sat in PDFs. People called just to ask questions the site should have answered.",
    approach:
      "We sketched the few tasks that mattered, wrote plain copy, and built a small site with large type, clear hours and a short enquiry form.",
    result:
      "This is a sample outcome, not a measured claim. In a real case study we would describe what changed, in the client’s words where possible.",
    tech: ["Next.js", "Accessible forms", "Simple hosting"],
    sample: true,
  },
  {
    slug: "sample-ops-portal",
    title: "An operations portal for a growing team",
    clientLabel: "Sample client",
    year: "Sample",
    sector: "operations",
    services: ["Custom software and business automation", "Cloud, hosting and IT support"],
    summary:
      "A labelled sample: a team was moving jobs through chat threads and spreadsheets, and work was easy to lose.",
    image: {
      src: "/images/work-02.jpg",
      alt: "Placeholder image for a sample operations portal case study.",
    },
    problem:
      "Nobody could see the same list of open jobs. Status lived in people’s heads. Handover at the end of a shift took too long.",
    approach:
      "We mapped the real process, then built a small internal tool with a shared queue, notes and a daily backup.",
    result:
      "Sample only. A real write-up would say what the team could do afterwards, without invented percentages.",
    tech: ["Web app", "Role-based access", "Scheduled backups"],
    sample: true,
  },
  {
    slug: "sample-field-app",
    title: "A field checklist app for on-site visits",
    clientLabel: "Sample client",
    year: "Sample",
    sector: "apps",
    services: ["Mobile apps", "Security and data-safety basics"],
    summary:
      "A labelled sample: staff needed a short checklist they could finish on a phone, even when the signal was poor.",
    image: {
      src: "/images/work-03.jpg",
      alt: "Placeholder image for a sample field app case study.",
    },
    problem:
      "Paper sheets went missing. Photos sat in personal phones. The office could not tell which visits were done.",
    approach:
      "We designed a short flow: open the visit, tick the list, add a note, send when a connection returns.",
    result:
      "Sample only. We will not invent time saved or error rates. Replace this with a real result.",
    tech: ["Mobile-first web app", "Offline queue", "Access control"],
    sample: true,
  },
];

export function getWork(slug: string) {
  return workItems.find((item) => item.slug === slug);
}

export function getWorkBySlugs(slugs: string[]) {
  return workItems.filter((item) => slugs.includes(item.slug));
}
