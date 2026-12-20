// Bundles src/doors.js into autodoor/assets/js/doors.js.
// Needs: npm install three esbuild   (run from a folder that has them, or set NODE_PATH)
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..');
const require = createRequire(path.join(process.env.ADE_MODULES || root, 'index.js'));
await require('esbuild').build({
  entryPoints: [path.join(root, 'src/doors.js')], outfile: path.join(root, 'autodoor/assets/js/doors.js'),
  bundle: true, minify: true, format: 'iife', globalName: 'AutoDoor3D', target: 'es2019', loader: { '.png': 'dataurl' },
  nodePaths: [path.join(process.env.ADE_MODULES || root, 'node_modules')], legalComments: 'none',
  banner: { js: '/* Auto Door 3D. Includes three.js, MIT licence, threejs.org */' },
});
console.log('built assets/js/doors.js');
