import type { ProjectMedia } from "@/types/project";

/** First-screen capture of a live project: public/projects/{slug}/home.webp (1920×1200 unless a size is given). */
export function homeShot(slug: string, alt: string, caption: string, size: [number, number] = [1920, 1200]): ProjectMedia {
  return { type: "image", src: `/projects/${slug}/home.webp`, width: size[0], height: size[1], alt, caption };
}
