// GitHub Pages serves 404.html for any unknown path. For a client-routed SPA,
// make it a copy of index.html so deep links (e.g. /paintings/2008-9-Flood)
// boot the app and let React Router resolve the route.
import { copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
copyFileSync(join(dist, 'index.html'), join(dist, '404.html'));
console.log('postbuild: dist/404.html written (SPA fallback)');
