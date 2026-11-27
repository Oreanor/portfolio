import type { ProjectMedia } from "@/types/project";

/** First-screen capture of a live project: public/projects/{slug}/home.webp (1920×1200 unless a size is given). */
// Replacing an image? Give it a new file name: optimized images are cached by URL for hours.
export function homeShot(slug: string, alt: string, caption: string, size: [number, number] = [1920, 1200], file = "home.webp"): ProjectMedia {
  return { type: "image", src: `/projects/${slug}/${file}`, width: size[0], height: size[1], alt, caption };
}
