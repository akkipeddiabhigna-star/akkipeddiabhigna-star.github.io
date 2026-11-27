/**
 * "What my world looks like" — a candid photo strip.
 *
 * HOW TO ADD YOUR PHOTOS
 * 1. Drop image files into `public/world/` (e.g. public/world/hiking.jpg).
 *    JPG/PNG/WebP all work. Landscape and portrait both look good.
 * 2. Add an entry below for each one. `aspect` controls the tile shape in the
 *    collage — use the photo's real width/height ratio (e.g. "4/5" portrait,
 *    "3/2" landscape, "1/1" square). `caption` is optional.
 * 3. That's it — the strip appears automatically. With fewer than 3 photos the
 *    section stays hidden, so nothing half-finished ever ships.
 *
 * Only use your own photos here. Aim for 6–9 for the best rhythm.
 */

export type WorldPhoto = {
  src: string;
  alt: string;
  caption?: string;
  /** CSS aspect-ratio string, e.g. "4/5", "3/2", "1/1". Defaults to 4/5. */
  aspect?: string;
};

export const worldPhotos: WorldPhoto[] = [
  {
    src: "/world/photo-1.jpg",
    alt: "At an art gallery, in front of a row of colorful screen-print cathedral paintings",
    caption: "Color theory, in person",
    aspect: "3/4",
  },
  {
    src: "/world/photo-2.jpg",
    alt: "Standing in a green meadow on the Yosemite Valley floor with granite cliffs behind",
    caption: "Yosemite Valley",
    aspect: "3/4",
  },
  {
    src: "/world/photo-3.jpg",
    alt: "At a roadside pull-off by a Sierra lake, next to a 'share the road' sign",
    caption: "Pulled over for the view",
    aspect: "3/4",
  },
];
