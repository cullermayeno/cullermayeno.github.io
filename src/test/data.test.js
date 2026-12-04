import { describe, it, expect } from 'vitest';
import paintings from '../data/paintings.json';
import quilts from '../data/quilts.json';
import other from '../data/other.json';

const collections = { paintings, quilts, other };

describe('artwork data', () => {
  it('has works in both collections', () => {
    expect(paintings.length).toBeGreaterThan(0);
    expect(quilts.length).toBeGreaterThan(0);
  });

  for (const [name, works] of Object.entries(collections)) {
    describe(name, () => {
      it('every work has a title, id and image', () => {
        for (const w of works) {
          expect(w.title, `${w.id} title`).toBeTruthy();
          expect(w.id, 'id').toBeTruthy();
          expect(w.image, `${w.id} image`).toMatch(/^art\/.+\.(jpe?g|png|gif)$/i);
        }
      });

      it('has the correct category on every work', () => {
        const expected = name[0].toUpperCase() + name.slice(1);
        for (const w of works) expect(w.category).toBe(expected);
      });

      it('has unique ids', () => {
        const ids = works.map((w) => w.id);
        expect(new Set(ids).size).toBe(ids.length);
      });

      it('image path matches the collection folder', () => {
        for (const w of works) expect(w.image.startsWith(`art/${name}/`)).toBe(true);
      });

      it('is sorted newest-first by year', () => {
        const years = works.map((w) => parseInt(w.year, 10)).filter(Boolean);
        const sorted = [...years].sort((a, b) => b - a);
        expect(years).toEqual(sorted);
      });
    });
  }
});
