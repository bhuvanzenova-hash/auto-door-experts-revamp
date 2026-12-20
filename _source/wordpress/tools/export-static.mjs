// Crawls a logged-out WordPress and writes a static copy with relative links.
import fs from 'node:fs'; import path from 'node:path';
const [U, OUT] = process.argv.slice(2), pages = new Map(), assets = new Map(), queue = ['/']; const seen = new Set(queue);
const skip = /^\/(wp-json|wp-admin|wp-login|feed|comments|xmlrpc|author)|\/feed\/|[?&](p|s|replytocom)=/;
const assetOut = p => p.startsWith('/wp-content/themes/autodoor/') ? p.slice(28) : p.startsWith('/wp-content/uploads/') ? 'media' + p.slice(19) : 'wp' + p.replace('/wp-includes', '').replace('/wp-content', '');
const get = async (u) => { for (let i = 0; i < 3; i++) { try { return await fetch(U + u, { redirect: 'manual' }); } catch (e) { if (i === 2) throw e; } } };
const isAsset = p => /\.(css|js|webp|png|jpe?g|svg|woff2?|ico|mp4)$/.test(p);
const work = async () => { while (queue.length) { const u = queue.shift(); const r = await get(u); if (r.status !== 200) { console.log(r.status, u, r.headers.get('location') || ''); continue; }
  const h = await r.text(); pages.set(u, h);
  for (const m of h.matchAll(/(?:href|src|action)=["']([^"']+)["']/g)) add(m[1]); for (const m of h.matchAll(/srcset="([^"]+)"/g)) m[1].split(',').forEach(x => add(x.trim().split(' ')[0])); } };
const add = (raw) => { let u = raw.replace(/&#0?38;|&amp;/g, '&'); if ((!u.startsWith(U) && !u.startsWith('/')) || u.startsWith('//')) return; u = u.replace(U, '').split('#')[0]; const p = u.split('?')[0]; if (!p) return; if (isAsset(p)) { assets.set(p, 1); return; } if (skip.test(u) || u.includes('?')) return; if (!seen.has(u)) { seen.add(u); queue.push(u); } };
await work(); await Promise.all([1, 2, 3, 4].map(work));
for (const n of ['tour.js', 'site.js']) assets.set('/wp-content/themes/autodoor/assets/js/' + n, 1);
for (const f of ['sofia-sans-condensed-latin-wght-normal', 'sofia-sans-latin-wght-normal']) assets.set(`/wp-content/themes/autodoor/assets/fonts/${f}.woff2`, 1);
const T = '/wp-content/themes/autodoor/assets/';
assets.set(T + 'hero/hero.mp4', 1); assets.set(T + 'hero/hero-m.mp4', 1);
for (const k of ['centre', 'single', 'double', 'telescopic', 'swing', 'existing', 'revolving']) { for (const s of 'sml') assets.set(`${T}tour/pano/${k}-${s}.webp`, 1); if (k !== 'centre') for (const s of 'ml') for (const t of k === 'revolving' ? [0] : [0, 1]) assets.set(`${T}tour/plate/${k}-${t}-${s}.webp`, 1); if (k !== 'centre') for (let i = 0; i < 30; i++) assets.set(`${T}tour/seq/${k}/${String(i).padStart(2, '0')}.webp`, 1); }
const write = (f, d) => { const t = path.join(OUT, f); fs.mkdirSync(path.dirname(t), { recursive: true }); fs.writeFileSync(t, d); };
const list = [...assets.keys()]; await Promise.all([0, 1, 2, 3, 4, 5].map(async k => { for (let i = k; i < list.length; i += 6) { const r = await get(list[i]); if (r.status !== 200) { console.log('asset', r.status, list[i]); continue; } write(assetOut(list[i]), Buffer.from(await r.arrayBuffer())); } }));
for (const [u, html] of pages) {
  const depth = u.split('/').filter(Boolean).length, up = '../'.repeat(depth);
  const fix = (raw) => { const u2 = raw.replace(U, ''), m = u2.match(/^(\/[^?#]*)?(\?[^#]*)?(#.*)?$/); if (!m || !m[1]) return raw; const p = m[1]; if (isAsset(p)) return up + assetOut(p); if (pages.has(p)) return (p === '/' ? up : up + p.slice(1)) + 'index.html' + (m[2] || '') + (m[3] || ''); return raw; };
  let h = html
    .replace(/<link rel=(?:"|')(?:https:\/\/api\.w\.org\/|alternate|EditURI|wlwmanifest|shortlink|canonical|dns-prefetch)(?:"|')[^>]*>\n?/g, '').replace(/<link rel="alternate"[^>]*>\n?/g, '').replace(/<meta name="generator"[^>]*>\n?/g, '')
    .replace(/<script type="speculationrules">[\s\S]*?<\/script>\n?/g, '').replace(/<script[^>]*>[^<]*_wpemojiSettings[\s\S]*?<\/script>\n?/g, '').replace(/<script id="wp-emoji[\s\S]*?<\/script>\n?/g, '').replace(/<script type="module">[\s\S]*?emoji[\s\S]*?<\/script>\n?/g, '')
    .replace(/var AUTODOOR = \{[\s\S]*?\};/, `var AUTODOOR = {"endpoint":"","tour":"${up}assets/js/tour.js","tourBase":"${up}assets/tour/"};`)
    .replace(/(<form class="qf"[^>]*action=")[^"]*"/, '$1#quote"').replace(/(<input type="hidden" name="page" value=")[^"]*"/, '$1"')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/g, '')
    .replace(/\b(href|src|data-film|data-film-small)=(["'])([^"']+)\2/g, (m, a, q, v) => v.startsWith(U) || v.startsWith('/') ? `${a}="${fix(v)}"` : m)
    .replace(/srcset="([^"]+)"/g, (m, v) => `srcset="${v.split(',').map(x => { const [a, b] = x.trim().split(' '); return fix(a) + (b ? ' ' + b : ''); }).join(', ')}"`);
  // Same head start WordPress gives: fetch a page while its link is being pointed at.
  h = h.replace('</body>', '<script type="speculationrules">{"prefetch":[{"source":"document","where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>\n</body>');
  if (!/name='robots'|name="robots"/.test(h)) h = h.replace('</title>', '</title>\n<meta name="robots" content="noindex, nofollow">');
  h = h.replaceAll(`${U}/wp-content/themes/autodoor/`.replaceAll('/', '\\/'), up.replaceAll('/', '\\/'));
  h = h.replace(/\/\*# sourceURL=[^*]*\*\/\n?/g, '');
  write(u.slice(1) + 'index.html', h);
}
const left = [...pages.keys()].filter(u => fs.readFileSync(path.join(OUT, u.slice(1) + 'index.html'), 'utf8').includes(new URL(U).host));
console.log(pages.size, 'pages,', list.length, 'assets, pages still pointing at WordPress:', left.length, left.slice(0, 5));
