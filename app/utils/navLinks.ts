export type NavLink = { label: string; to: string; match?: string; children?: NavLink[] };

// হেডারে সরাসরি দেখানো লিংক
export const primaryNav: NavLink[] = [
  { label: "Home", to: "/", match: "=/" },
  { label: "About", to: "/about" },
  {
    label: "Membership",
    to: "/membership",
    children: [
      { label: "Membership Info", to: "/membership", match: "=/membership" },
      { label: "Life Members", to: "/life-members" },
      { label: "General Members", to: "/general-members" },
    ],
  },
  { label: "Events", to: "/events" },
  { label: "Journal", to: "/journal" },
  { label: "News", to: "/news" },
  { label: "Notices", to: "/notices" },
  { label: "Researches", to: "/researches/published", match: "/researches" },
  { label: "Find Physiatrist", to: "/find-physiatrist" },
];

// "More" ড্রপডাউনে থাকা লিংক
export const moreNav: NavLink[] = [
  { label: "Academic Activities", to: "/academic-activities" },
  { label: "EC Committee", to: "/ec-committee" },
  { label: "Videos", to: "/videos" },
  { label: "Publications", to: "/publications" },
];
