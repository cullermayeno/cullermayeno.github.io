import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import paintings from '../data/paintings.json';
import quilts from '../data/quilts.json';

const publicDir = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'public');

describe('image files exist on disk', () => {
  for (const w of [...paintings, ...quilts]) {
    it(`${w.id} → ${w.image}`, () => {
      expect(existsSync(join(publicDir, w.image))).toBe(true);
    });
  }
});
