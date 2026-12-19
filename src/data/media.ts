// Shared shapes for the image beside an entry on the list pages and the home
// page. Projects and publications both use them.

import type { ImageMetadata } from "astro";

/**
 * The image beside an entry: a photo, a chart, a diagram or a short video. It
 * is set in a 3:2 frame, and a click on it opens `href`, or the full-size
 * image.
 */
export interface Thumbnail {
  src: ImageMetadata;
  /** Describes the image for screen readers. */
  alt: string;
  /**
   * `contain` (the default) fits the whole image inside the frame, on a white
   * ground, so a chart or a diagram is never cropped. `cover` fills the frame
   * and crops the edges, for photos.
   */
  fit?: "contain" | "cover";
  /** Where a click on the image goes. Defaults to the full-size image. */
  href?: string;
  /**
   * A short, silent clip, as a path under public/media (H.264 MP4, about
   * 600px wide). It loops in the frame while it is on screen, with `src` as
   * its poster frame. Under reduced motion only the poster shows.
   */
  video?: string;
}

/**
 * The icon shown in place of a missing image, from the Lucide set
 * (src/components/Icon.astro). Projects default to `code-xml` and
 * publications to `file-text`.
 */
export type IconName = "code-xml" | "file-text" | "hand" | "landmark";
