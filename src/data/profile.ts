// Single source of truth for who Calvin is: identity, bio, headline facts and
// the links that point elsewhere. Rendered by the home page, the About page,
// the footer and /links. Edit here and every one of them updates.

export const profile = {
  name: "Calvin Stahoviak",
  tagline: "Roboticist & Computer Scientist",
  /** Shown in the footer block on every page. */
  status: "Available for opportunities",
  role: "Member of Technical Staff",
  employer: "Sandia National Laboratories",
  location: "Albuquerque, NM",
  degree: "M.S. Computer Science",
  university: "University of New Mexico",
  focus: "Autonomous robotics, RL, computer vision",
  clearance: "Active DOE L",
  email: "cjstahoviak@gmail.com",
};

/**
 * Bio paragraphs. The first is the professional summary and also opens the
 * home page; the About page shows all of them in order.
 */
export const bio: string[] = [
  "I'm a computer scientist and roboticist at Sandia National Laboratories in Albuquerque, New Mexico. My research spans autonomous robotics, machine learning, and computer vision. I completed my M.S. in Computer Science at the University of New Mexico, where my thesis on multi-robot transport was awarded distinction.",
  "Outside the lab, I studied abroad in Akita, Japan, and continue studying Japanese (JLPT ~N3). I volunteer as a judge chair for regional STEM science fairs. I love art, basketball, and design. This is my cat Scratch; she is 3 years old.",
];

/** Professional profiles, linked from the home page and the footer. */
export const social = {
  github: "https://github.com/cjstahoviak",
  linkedin: "https://www.linkedin.com/in/calvin-stahoviak/",
  scholar: "https://scholar.google.com/citations?user=0ELvLnwAAAAJ&hl=en",
};

/** The logos src/components/BrandIcon.astro can draw, one per service. */
export type BrandIconName =
  | "chess-com"
  | "github"
  | "goodreads"
  | "google-scholar"
  | "instagram"
  | "letterboxd"
  | "linkedin"
  | "myanimelist"
  | "strava"
  | "vivino";

export interface LinkItem {
  label: string;
  href: string;
}

/** A /links row: a link plus the service's logo, shown beside the label. */
export interface LinkTreeItem extends LinkItem {
  icon: BrandIconName;
}

/** Every outbound profile, in the order /links lists them. */
export const linkTree: LinkTreeItem[] = [
  { label: "LinkedIn", href: social.linkedin, icon: "linkedin" },
  { label: "GitHub", href: social.github, icon: "github" },
  { label: "Google Scholar", href: social.scholar, icon: "google-scholar" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/calvinnjames/",
    icon: "instagram",
  },
  {
    label: "Goodreads",
    href: "https://www.goodreads.com/user/show/196701152-calvin",
    icon: "goodreads",
  },
  {
    label: "Letterboxd",
    href: "https://letterboxd.com/cjstahoviak/",
    icon: "letterboxd",
  },
  {
    label: "MyAnimeList",
    href: "https://myanimelist.net/profile/goToBedCalvin",
    icon: "myanimelist",
  },
  {
    label: "Strava",
    href: "https://www.strava.com/athletes/198820895",
    icon: "strava",
  },
  {
    label: "Chess.com",
    href: "https://www.chess.com/member/calvinblunders",
    icon: "chess-com",
  },
  {
    label: "Vivino",
    href: "https://www.vivino.com/users/calvin.stahoviak",
    icon: "vivino",
  },
];
