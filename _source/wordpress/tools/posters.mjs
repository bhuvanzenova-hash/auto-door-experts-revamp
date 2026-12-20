// Renders the still images used before the 3D loads, in the quote form and where 3D is unavailable.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), require = createRequire(path.join(process.env.ADE_MODULES || root, 'index.js'));
const pup = require('puppeteer-core'), out = process.argv[2];
const b = await (pup.default || pup).launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--use-angle=metal', '--ignore-gpu-blocklist', '--hide-scrollbars'] });
const p = await b.newPage(); await p.setViewport({ width: 1100, height: 760 });
await p.setContent('<body style="margin:0;background:transparent"><canvas id="c" style="width:1100px;height:760px;display:block"></canvas></body>');
await p.addScriptTag({ content: fs.readFileSync(path.join(root, 'autodoor/assets/js/doors.js'), 'utf8') });
await p.evaluate(() => { window.A = AutoDoor3D.mount(document.getElementById('c'), { still: true }); });
for (const n of ['single', 'double', 'telescopic', 'swing', 'existing', 'revolving']) {
  await p.evaluate((n) => { A.show(n); A.set(n === 'revolving' ? 0.12 : n === 'double' || n === 'telescopic' ? 0.88 : 0.85); }, n);
  await new Promise((r) => setTimeout(r, 350)); await p.screenshot({ path: path.join(out, `${n}.png`), omitBackground: true });
}
await b.close();
