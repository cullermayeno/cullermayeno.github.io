/**
 * Artwork data. Each array is the source of truth for its medium — add a work
 * by dropping its image in public/art/<medium>/ and appending an object here
 * (or editing the matching JSON file). Shape: see the `Work` type in the
 * Taupe Portfolio design system (id, title, category, image, materials,
 * dimensions, year, status, description, details, alt).
 */
import paintings from './paintings.json';
import quilts from './quilts.json';
import other from './other.json';

// Resolve image paths against Vite's base URL so it works at any deploy path.
const base = import.meta.env.BASE_URL;
const withBase = (work) => ({
  ...work,
  image: work.image ? base + work.image.replace(/^\//, '') : work.image,
  details: work.details
    ? work.details.map((d) => ({ ...d, src: d.src ? base + d.src.replace(/^\//, '') : d.src }))
    : undefined,
});

export const paintingsData = paintings.map(withBase);
export const quiltsData = quilts.map(withBase);
export const otherData = other.map(withBase);

// Each medium is a self-contained config: label, lead copy and its works.
// Adding a medium (e.g. "other") here wires up its route, nav item and home
// section automatically — no component edits needed.
export const collections = {
  paintings: {
    label: 'Paintings',
    singular: 'Painting',
    lead: 'Acrylic on canvas, worked over two decades — portraits, flowers, abstracts and places.',
    data: paintingsData,
  },
  quilts: {
    label: 'Quilts',
    singular: 'Quilt',
    lead: 'Hand-pieced and hand-quilted textile work.',
    data: quiltsData,
  },
  other: {
    label: 'Other',
    singular: 'Work',
    lead: 'Works on paper, non-quilt textiles, and other pieces.',
    data: otherData,
  },
};

export const mediums = Object.keys(collections);

// Route/link to a single work. Curry by medium for use as ArtworkGrid's `linkFor`.
export const linkFor = (medium) => (work) => `/${medium}/${work.id}`;

export function findWork(medium, id) {
  const col = collections[medium];
  return col ? col.data.find((w) => w.id === id) : undefined;
}
