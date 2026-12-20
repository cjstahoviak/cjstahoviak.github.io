// Single source of truth for publications.
// Rendered by the home page list (index.astro) and the publications page
// (publications.astro, via PublicationEntry.astro). Edit here — both pages
// update. The exported list is sorted newest first.

import type { IconName, Thumbnail } from "./media";
import dynamoTrial from "../assets/publications/dynamo-trial-20.jpg";
import constrainedMotionSetup from "../assets/publications/rapid-constrained-motion-setup.jpg";
import perceivedConstraintAbstract from "../assets/publications/perceived-constraint-graphical-abstract.jpg";
import perceivedConstraintValve from "../assets/publications/perceived-constraint-valve.jpg";

export interface Publication {
  /** Full paper title, as shown on the publications page. */
  title: string;
  /** Optional shorter title, for layouts too tight for the full one. */
  shortTitle?: string;
  /** Lead author in citation form, e.g. "Stahoviak, C." — rendered as "<lead> et al." */
  leadAuthor: string;
  /** Venue abbreviation, e.g. "MECC". */
  venue: string;
  year: number;
  status: "accepted" | "published";
  /** 2–5 skills demonstrated by the work. Not currently rendered. */
  skillTags: string[];
  /** External "see more" link (paper page, DOI, etc.). */
  link?: string;
  /**
   * Image beside the entry, on the publications page and the home page. A
   * click opens it full size.
   */
  image?: Thumbnail;
  /** Icon shown in the image's place when there is none. Defaults to file-text. */
  icon?: IconName;
}

const entries: Publication[] = [
  {
    title:
      "Dynamic Admittance Parametrisation of Non-Prehensile Multi-Robot Transport with Optimal Coordinated Planning",
    shortTitle:
      "Dynamic Admittance Parametrisation of Non-Prehensile Multi-Robot Transport",
    leadAuthor: "Stahoviak, C.",
    venue: "MECC",
    year: 2026,
    status: "accepted",
    skillTags: ["Control Theory", "Multi-Robot Systems", "Motion Planning", "Optimization"],
    link: "https://bclab-unm.github.io/MARIAM/",
    image: {
      src: dynamoTrial,
      alt: "Video of two mobile manipulators carrying a payload between their end-effector plates across a lab floor, with no grasp on it, under dynamic admittance control.",
      fit: "cover",
      video: "/media/dynamo-trial-20.mp4",
      href: "https://bclab-unm.github.io/MARIAM/",
    },
  },
  {
    title:
      "Reliability of Mobile Camera-Based Hand Sign Recognition in Outdoor Environments",
    leadAuthor: "Stocco, P.",
    venue: "MECC",
    year: 2026,
    status: "accepted",
    skillTags: ["Computer Vision", "Human-Robot Interaction", "Mobile Robotics"],
    icon: "hand",
  },
  {
    title:
      "Perceived Constraint Identification Using Physics-Informed Deep Neural Networks",
    leadAuthor: "Kim, R.",
    venue: "ASME LDSC",
    year: 2026,
    status: "published",
    skillTags: ["Physics-Informed ML", "Deep Learning", "System Identification"],
    link: "https://asmedigitalcollection.asme.org/lettersdynsys/article-abstract/6/1/011008/1221793/Perceived-Constraint-Identification-Using-Physics?redirectedFrom=fulltext",
    image: {
      src: perceivedConstraintValve,
      alt: "A pipe valve reconstructed in 3D from the robot's depth camera, beside the robot arm. The detector has labelled the handwheel, pipe and pipe valve, and a dashed blue line with a curved arrow marks the handwheel's estimated axis of rotation.",
      fit: "cover",
      // A click opens the whole graphical abstract: three scenes and the pipeline.
      href: perceivedConstraintAbstract.src,
    },
  },
  {
    title:
      "Rapid Constrained Object Motion Estimation based on Centroid Localization of Semantically Labeled Objects",
    shortTitle:
      "Rapid Constrained Object Motion Estimation via Centroid Localization",
    leadAuthor: "Young, C.",
    venue: "AIM",
    year: 2024,
    status: "published",
    skillTags: ["Computer Vision", "CUDA", "ROS", "State Estimation"],
    link: "https://ieeexplore.ieee.org/document/10637056",
    image: {
      src: constrainedMotionSetup,
      alt: "Photo of the experimental setup: a robot arm with a camera at its wrist looks at a blue block on a linear slider. An inset shows the camera's view, with the block and its bearings outlined and labelled by the object detector.",
      fit: "cover",
    },
  },
];

/**
 * Newest first, sorted at build time. The sort is stable, so papers sharing a
 * year keep the order they appear in above — reorder them there to control it.
 */
export const publications: Publication[] = [...entries].sort((a, b) => b.year - a.year);
