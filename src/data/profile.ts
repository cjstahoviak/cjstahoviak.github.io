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

export interface LinkItem {
  label: string;
  href: string;
}

/** Every outbound profile, in the order /links lists them. */
export const linkTree: LinkItem[] = [
  { label: "LinkedIn", href: social.linkedin },
  { label: "GitHub", href: social.github },
  { label: "Google Scholar", href: social.scholar },
  { label: "Instagram", href: "https://www.instagram.com/calvinnjames/" },
  {
    label: "Goodreads",
    href: "https://www.goodreads.com/user/show/196701152-calvin",
  },
  { label: "Letterboxd", href: "https://letterboxd.com/cjstahoviak/" },
  { label: "MyAnimeList", href: "https://myanimelist.net/profile/goToBedCalvin" },
  { label: "Strava", href: "https://www.strava.com/athletes/198820895" },
  { label: "Vivino", href: "https://www.vivino.com/users/calvin.stahoviak" },
];

/** Earlier versions of this site, kept online under /archive. */
export const archives: LinkItem[] = [
  { label: "2025", href: "/archive/2025/index.html" },
];
