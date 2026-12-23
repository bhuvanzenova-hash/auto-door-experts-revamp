/* Walk-in showroom. Photo-real 360 scenes with the opening door laid exactly over them. No libraries. */
(function () {
  'use strict';
  var VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}';
  var FRAG = [
    'precision highp float;varying vec2 v;uniform sampler2D a,b,f0,f1,p0,p1;uniform vec2 tan;uniform mat3 cam;uniform float mixAB,hasDoor,blend;uniform vec3 lay;',
    'uniform vec3 fw,rt,up;uniform vec2 ptan;uniform vec4 box;const float PI=3.14159265;',
    'vec3 pano(sampler2D t,vec3 d){return texture2D(t,vec2(.5+atan(d.x,d.y)/(2.*PI),.5-asin(clamp(d.z,-1.,1.))/PI)).rgb;}',
    'void main(){vec3 d=normalize(cam*vec3(v.x*tan.x,1.,v.y*tan.y));vec3 c=pano(a,d);',
    'if(hasDoor>0.){float z=dot(d,fw);if(z>.1){vec2 q=vec2(dot(d,rt)/z/ptan.x,dot(d,up)/z/ptan.y)*.5+.5;vec2 o=smoothstep(vec2(0.),vec2(.06),q)*smoothstep(vec2(0.),vec2(.06),1.-q);float s=o.x*o.y;vec2 g=vec2(q.x,1.-q.y);if(s*lay.x>0.)c=mix(c,texture2D(p0,g).rgb,s*lay.x);vec2 u=vec2((q.x-box.x)/(box.y-box.x),(q.y-box.z)/(box.w-box.z));',
    'vec2 e=smoothstep(vec2(0.),vec2(.035),u)*smoothstep(vec2(0.),vec2(.035),1.-u);float k=e.x*e.y*hasDoor*lay.y;if(k>0.){vec2 w=vec2(u.x,1.-u.y);c=mix(c,mix(texture2D(f0,w).rgb,texture2D(f1,w).rgb,blend),k);}if(s*lay.z>0.)c=mix(c,texture2D(p1,g).rgb,s*lay.z);}}',
    'if(mixAB>0.)c=mix(c,pano(b,d),mixAB);gl_FragColor=vec4(c,1.);}'
  ].join('\n');
  var D = Math.PI / 180, clamp = function (x, a, b) { return Math.min(b, Math.max(a, x)); };
  var ease = function (t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
  var wrap = function (a) { return a - Math.round(a / (2 * Math.PI)) * 2 * Math.PI; };
  var norm = function (v) { var l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };
  var cross = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
  var dot = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
  var sub = function (a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; };

  window.AutoDoorTour = function (root, cfg) {
    var $ = function (s) { return root.querySelector(s); }, canvas = $('[data-view]'), pins = $('[data-pins]'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var doors = cfg.doors, order = cfg.order, S = { yaw: 0, pitch: .02, fov: 70 }, here = '', busy = false, raf = 0, last = 0, spin = 0, spinP = 0, walk = null, anim = null, frame = 0, open = false, token = 0, hint = $('[data-hint]');
    var gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return null;
    var sh = function (t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['a', 'b', 'f0', 'f1', 'tan', 'cam', 'mixAB', 'hasDoor', 'blend', 'fw', 'rt', 'up', 'ptan', 'box', 'p0', 'p1', 'lay'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
    ['a', 'b', 'f0', 'f1', 'p0', 'p1'].forEach(function (n, i) { gl.uniform1i(U[n], i); });
    var big = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), cfg.lite ? 4096 : 8192) >= 8192 && Math.min(screen.width, screen.height) > 700;
    var tex = [0, 1, 2, 3, 4, 5].map(function () { var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([43, 35, 37])); ['MIN', 'MAG'].forEach(function (m) { gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + m + '_FILTER'], gl.LINEAR); }); ['S', 'T'].forEach(function (m) { gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_WRAP_' + m], gl.CLAMP_TO_EDGE); }); return t; });
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    var put = function (unit, img) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex[unit]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); };
    var swap = function (i, j) { var t = tex[i]; tex[i] = tex[j]; tex[j] = t; [i, j].forEach(function (k) { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, tex[k]); }); };
    var img = function (src) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { (i.decode ? i.decode().catch(function () {}) : Promise.resolve()).then(function () { ok(i); }); }; i.onerror = no; i.src = src; }); };
    var dirTo = function (from, to) { return norm(sub(to, from)); }, aim = function (d) { return { yaw: Math.atan2(d[0], d[1]), pitch: Math.asin(d[2]) }; };
    var eye = function (n) { return n === 'centre' ? cfg.centre : doors[n].eye; };

    /* door sequences */
    var seqs = {}, mixAB = 0, door = null, doorK = 0, shown = [-1, -1];
    var loadSeq = function (n) {
      if (seqs[n]) return seqs[n].ready;
      var q = seqs[n] = { f: [] }, list = []; for (var i = 0; i < cfg.frames; i++) list.push(i);
      var one = function () { if (!list.length) return Promise.resolve(); var i = list.shift(); return img(cfg.base + 'seq/' + n + '/' + (i < 10 ? '0' : '') + i + '.webp?' + cfg.ver).then(function (m) { q.f[i] = m; return one(); }); };
      q.ready = Promise.all([one(), one(), one(), one(), one(), one()]); q.ready.catch(function () { delete seqs[n]; }); return q.ready;
    };
    // Sharp pictures of the whole front view, door shut and door open. They cover the moving frames whenever the door is at rest.
    var lay = [0, 1, 0], have = [false, false], stop = false;
    var loadPlate = function (n, t) { return img(cfg.base + 'plate/' + n + '-' + t + (big ? '-l' : '-m') + '.webp?' + cfg.ver).then(function (m) { if (here === n && door === n) { put(4 + t, m); have[t] = true; go(); } }).catch(function () {}); };
    var settle = function (dt) {
      var shut = !anim && frame === 0, wide = !anim && frame === cfg.frames - 1 && !doors[door].spin, want = [have[0] ? 1 : 0, shut && lay[0] === 1 ? 0 : 1, wide && have[1] ? 1 : 0], busy = false;
      want.forEach(function (w, i) { if (lay[i] === w) return; var s = dt * (w ? (i === 1 ? 60 : 4) : 5); lay[i] = w > lay[i] ? Math.min(w, lay[i] + s) : Math.max(w, lay[i] - s); busy = true; }); return busy;
    };
    var setDoor = function (n) {
      door = null; doorK = 0; lay = [0, 1, 0]; have = [false, false]; stop = false; if (!n) return;
      var d = doors[n], fw = dirTo(d.eye, d.look), rt = norm(cross(fw, [0, 0, 1])), up = cross(rt, fw), t = Math.tan(cfg.fov / 2 * D);
      gl.uniform3fv(U.fw, fw); gl.uniform3fv(U.rt, rt); gl.uniform3fv(U.up, up); gl.uniform2f(U.ptan, t, t / cfg.aspect); gl.uniform4fv(U.box, d.box); door = n; shown = [-1, -1];
    };
    var showFrame = function (x) {
      var f = seqs[door] && seqs[door].f, n = cfg.frames; if (!f) return; var loop = doors[door].spin, i = Math.floor(x), j = loop ? (i + 1) % n : Math.min(n - 1, i + 1); i = loop ? i % n : clamp(i, 0, n - 1);
      if (shown[0] !== i) { if (shown[1] === i) { swap(2, 3); shown = [i, shown[0]]; } else { put(2, f[i]); shown[0] = i; } } if (shown[1] !== j) { put(3, f[j]); shown[1] = j; }
      gl.uniform1f(U.blend, x - Math.floor(x));
    };

    /* drawing */
    var size = function () { var r = Math.min(window.devicePixelRatio || 1, big ? 2 : 1.75), w = Math.round(canvas.clientWidth * r), h = Math.round(canvas.clientHeight * r); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); } };
    var basis = function () { var cy = Math.cos(S.yaw), sy = Math.sin(S.yaw), cp = Math.cos(S.pitch), sp = Math.sin(S.pitch); return { f: [sy * cp, cy * cp, sp], r: [cy, -sy, 0], u: [-sy * sp, -cy * sp, cp] }; };
    var tans = function () { var t = Math.tan(S.fov / 2 * D), a = canvas.clientWidth / Math.max(1, canvas.clientHeight); return [t * a, t]; };
    var draw = function () {
      size(); var b = basis(), t = tans();
      gl.uniformMatrix3fv(U.cam, false, [b.r[0], b.r[1], b.r[2], b.f[0], b.f[1], b.f[2], b.u[0], b.u[1], b.u[2]]); gl.uniform2f(U.tan, t[0], t[1]); gl.uniform1f(U.mixAB, mixAB); gl.uniform1f(U.hasDoor, door ? doorK : 0); gl.uniform3fv(U.lay, lay);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      var W = canvas.clientWidth, H = canvas.clientHeight;
      marks.forEach(function (m) { var d = m.dir, z = d && !(walk && !walk.still) ? dot(d, b.f) : 0, x = z > .15 ? dot(d, b.r) / z / t[0] : 9, y = z > .15 ? dot(d, b.u) / z / t[1] : 9, on = Math.abs(x) < 1.05 && Math.abs(y) < 1; m.el.hidden = !on; if (on) m.el.style.transform = 'translate(-50%,-100%) translate(' + ((x * .5 + .5) * W).toFixed(1) + 'px,' + ((.5 - y * .5) * H).toFixed(1) + 'px)'; });
    };
    var tick = function (now) {
      raf = 0; var dt = clamp((now - last) / 1000, .001, .05), more = false; last = now;
      if (walk) {
        walk.t = Math.min(1, walk.t + dt / walk.s); var k = walk.t, ph = function (x, y) { return ease(clamp((k - x) / (y - x), 0, 1)); };
        S.yaw = walk.y0 + (walk.still ? walk.turn * ph(0, 1) : walk.turn * ph(0, .46) + walk.settle * ph(.5, 1)); S.pitch = walk.p0 + (walk.p1 - walk.p0) * ph(.1, .95);
        S.fov = k < .56 ? walk.f0 + (walk.fm - walk.f0) * ph(.12, .56) : walk.fm + (walk.f1 - walk.fm) * ph(.56, 1); if (!walk.still) mixAB = ph(.42, .68);
        if (walk.t >= 1) { var done = walk.done; walk = null; done(); } more = true;
      } else {
        if (Math.abs(spin) + Math.abs(spinP) > 1e-4) { S.yaw += spin; S.pitch = clamp(S.pitch + spinP, -1.1, 1.1); spin *= Math.pow(.02, dt); spinP *= Math.pow(.02, dt); more = true; }
        if (door && doorK < 1) { doorK = Math.min(1, doorK + dt * 6); more = true; }
        if (anim && door) {
          if (doors[door].spin) { var f1 = frame + dt * cfg.frames / 2.6; if (stop && f1 >= cfg.frames) { f1 = 0; anim = null; stop = false; } frame = f1 % cfg.frames; more = true; }
          else { frame = clamp(frame + anim * dt * cfg.frames / 1.5, 0, cfg.frames - 1); if (anim < 0 ? frame <= 0 : frame >= cfg.frames - 1) anim = null; more = true; }
          showFrame(frame);
        }
        if (door && settle(dt)) more = true;
      }
      draw(); if (more) kick();
    };
    var kick = function () { if (!raf && root.open) { raf = requestAnimationFrame(tick); } };
    var go = function () { last = performance.now(); kick(); };

    /* labels on the other doors */
    var marks = order.map(function (n) { var e = document.createElement('button'); e.type = 'button'; e.textContent = doors[n].name; e.addEventListener('click', function () { visit(n); }); pins.appendChild(e); return { n: n, el: e, dir: null }; });
    order.forEach(function (n) { var e = document.createElement('button'); e.type = 'button'; e.textContent = doors[n].name; e.addEventListener('click', function () { visit(n); }); $('[data-list]').appendChild(e); });
    var label = function () { marks.forEach(function (m) { m.dir = m.n === here ? null : dirTo(eye(here), doors[m.n].tag); m.el.classList.toggle('is-far', here !== 'centre'); }); };

    // Frame each doorway in the part of the screen the panel leaves free, whatever the screen shape.
    var panel = $('[data-panel]'), list = $('[data-list]');
    var frameUp = function (n) {
      var W = canvas.clientWidth, H = Math.max(1, canvas.clientHeight), a = W / H; if (n === 'centre') return { yaw: a < .9 ? -.4 : 0, pitch: a < 1 ? -.02 : .05, fov: a < .8 ? 78 : a < 1.3 ? 74 : 66 };
      var was = panel.hidden; panel.hidden = false; var r = panel.getBoundingClientRect(); panel.hidden = was;
      var side = r.width < W * .6 && H < 521, fw = side ? (W - r.width) / W : 1, fh = side ? 1 : clamp((r.top + 8) / H, .4, 1), top = side ? 0 : 20 / H;
      var d = doors[n], t = Math.tan(cfg.fov / 2 * D), hw = (d.box[1] - d.box[0]) * t * (a < 1 ? 1.02 : 1.34), hh = (d.box[3] - d.box[2]) * t / cfg.aspect * 1.3, f = clamp(2 * Math.atan(Math.max(hh / (fh - top), hw / a / fw)) / D, 40, 92), k = Math.tan(f / 2 * D);
      var v = aim(dirTo(d.eye, d.look)), cx = Math.atan((d.box[0] + d.box[1] - 1) * t), cy = Math.atan((d.box[2] + d.box[3] - 1) * t / cfg.aspect);
      return { yaw: v.yaw + cx + Math.atan(k * a * (1 - fw)), pitch: v.pitch + cy - Math.atan(k * (1 - fh - top)), fov: f };
    };
    var fit = function (n) { return frameUp(n).fov; }, face = frameUp;
    var say = function (n) {
      var c = n === 'centre', d = doors[n]; root.classList.toggle('is-door', !c); panel.hidden = c; $('[data-home]').hidden = c; list.hidden = !c;
      if (c) return; $('[data-name]').textContent = d.name; $('[data-text]').textContent = d.text; var l = $('[data-link]'); l.setAttribute('href', d.href); l.textContent = d.spin ? 'Book a repair' : 'Get a quote';
    };
    var toggle = $('[data-toggle]'), word = function () { toggle.textContent = doors[here] && doors[here].spin ? (anim && !stop ? 'Stop' : 'Turn') : open ? 'Close door' : 'Open door'; };
    var setOpen = function (v) { if (!door || !seqs[door] || seqs[door].f.filter(Boolean).length < cfg.frames) return; open = v; if (calm && !doors[door].spin) { frame = v ? cfg.frames - 1 : 0; showFrame(frame); anim = null; draw(); } else if (doors[door].spin) { if (v) { anim = 1; stop = false; } else stop = !!anim; } else anim = v ? 1 : -1; word(); go(); };
    toggle.addEventListener('click', function () { setOpen(!open); });

    var wait = $('[data-wait]'), loading = function (on) { wait.hidden = !on; };
    var visit = function (n) {
      if (busy || n === here) return; busy = true; var id = ++token, first = !here, v = face(n), slow = setTimeout(function () { loading(true); }, 250);
      if (n !== 'centre') loadSeq(n).catch(function () {});
      var small = img(cfg.base + 'pano/' + n + '-s.webp?' + cfg.ver), large = img(cfg.base + 'pano/' + n + (big ? '-l' : '-m') + '.webp?' + cfg.ver);
      var ready = Promise.race([large, new Promise(function (r) { setTimeout(r, first ? 900 : 700); }).then(function () { return small; })]).catch(function () { return small; });
      ready.then(function (m) {
        clearTimeout(slow); loading(false); if (id !== token) return; anim = null; put(1, m);
        var land = function () {
          swap(0, 1); mixAB = 0; walk = null; here = n; S.yaw = v.yaw; S.pitch = v.pitch; S.fov = fit(n); busy = false; open = false; frame = 0; setDoor(null); say(n); label(); word(); go();
          large.then(function (L) { if (here === n && L !== m) { put(0, L); go(); } }).catch(function () {});
          if (n !== 'centre') { toggle.disabled = true; loadSeq(n).then(function () { if (here !== n) return; setDoor(n); showFrame(0); toggle.disabled = false; go(); loadPlate(n, 0).then(function () { if (here === n && !doors[n].spin) loadPlate(n, 1); }); setTimeout(function () { if (here === n && !open) setOpen(true); }, calm ? 0 : 650); }).catch(function () { toggle.hidden = true; }); }
          root.dispatchEvent(new CustomEvent('tour:arrive', { detail: n }));
        };
        if (first && n === 'centre' && !calm) { land(); walk = { t: 0, s: 2.6, y0: v.yaw - 1.15, turn: 1.15, settle: 0, p0: v.pitch, p1: v.pitch, f0: v.fov, fm: v.fov, f1: v.fov, still: true, done: function () {} }; go(); return; }
        if (first || calm) { land(); return; }
        // Turn toward where we are going, lean in, dissolve and settle. Every view shares one compass, so it reads as walking.
        var back = n === 'centre', t = back ? S.yaw : aim(dirTo(eye(here), doors[n].look)).yaw, f1 = fit(n), turn = wrap(t - S.yaw);
        walk = { t: 0, s: 1.7, y0: S.yaw, turn: turn, settle: wrap(v.yaw - S.yaw - turn), p0: S.pitch, p1: v.pitch, f0: S.fov, fm: back ? Math.min(96, S.fov * 1.25) : Math.min(S.fov, f1) * .55, f1: f1, done: land }; go();
      }).catch(function () { clearTimeout(slow); busy = false; loading(false); $('[data-error]').hidden = false; });
    };

    /* look around: drag, wheel, pinch, keys */
    var pts = {}, pinch = 0, moved = 0, t0 = 0;
    canvas.addEventListener('pointerdown', function (e) { canvas.setPointerCapture(e.pointerId); pts[e.pointerId] = [e.clientX, e.clientY]; spin = spinP = 0; if (walk && walk.still) walk = null; moved = 0; t0 = e.timeStamp; canvas.classList.add('is-held'); });
    canvas.addEventListener('pointermove', function (e) {
      var p = pts[e.pointerId]; if (!p || walk) return; var ids = Object.keys(pts), dx = e.clientX - p[0], dy = e.clientY - p[1]; pts[e.pointerId] = [e.clientX, e.clientY];
      if (ids.length > 1) { var a = pts[ids[0]], b = pts[ids[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(pinch / d); pinch = d; moved = 99; return; }
      var k = S.fov * D / canvas.clientHeight; moved += Math.abs(dx) + Math.abs(dy); S.yaw -= dx * k; S.pitch = clamp(S.pitch + dy * k, -1.1, 1.1); spin = -dx * k * .5; spinP = dy * k * .5; if (moved > 24 && hint) { hint.hidden = true; } go();
    });
    var lift = function (e) { if (!pts[e.pointerId]) return; delete pts[e.pointerId]; pinch = 0; canvas.classList.remove('is-held'); if (calm) spin = spinP = 0; if (moved < 8 && e.type === 'pointerup' && e.timeStamp - t0 < 500) tap(e); go(); };
    canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift);
    var zoom = function (k) { S.fov = clamp(S.fov * k, 28, 92); go(); };
    canvas.addEventListener('wheel', function (e) { e.preventDefault(); if (!walk) zoom(Math.exp(clamp(e.deltaY, -60, 60) * .0016)); }, { passive: false });
    var tap = function (e) {                                   // tap a doorway: open it, or walk to it
      var r = canvas.getBoundingClientRect(), t = tans(), b = basis(), x = ((e.clientX - r.left) / r.width * 2 - 1) * t[0], y = (1 - (e.clientY - r.top) / r.height * 2) * t[1], d = norm([0, 1, 2].map(function (i) { return b.f[i] + b.r[i] * x + b.u[i] * y; }));
      if (door) { var q = doors[door], fw = dirTo(q.eye, q.look); if (dot(d, fw) > Math.cos(20 * D)) { setOpen(!open); return; } }
      var best = null, far = .955; order.forEach(function (n) { if (n === here) return; var c = dot(d, dirTo(eye(here), doors[n].look)); if (c > far) { far = c; best = n; } }); if (best) visit(best);
    };
    root.addEventListener('keydown', function (e) {
      if (e.target.closest('a,button') && (e.key === 'Enter' || e.key === ' ')) return; var m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
      if (m && !walk) { e.preventDefault(); spin = m[0] * .03; spinP = m[1] * .02; go(); } if (e.key === '+' || e.key === '=') zoom(.9); if (e.key === '-') zoom(1.1);
    });
    var step = function (k) { var i = order.indexOf(here); visit(order[(i + k + order.length) % order.length]); };
    $('[data-prev]').addEventListener('click', function () { step(-1); }); $('[data-next]').addEventListener('click', function () { step(1); }); $('[data-home]').addEventListener('click', function () { visit('centre'); });
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); root.close(); });
    new ResizeObserver(function () { if (!root.open || !here) return; if (!walk) { var v = frameUp(here); S.fov = v.fov; S.pitch = v.pitch; } go(); }).observe(canvas);
    return { enter: function (n) { if (here) { if (n && n !== here) visit(n); else go(); } else visit(n || 'centre'); }, wake: go, get where() { return here; }, state: S };
  };
})();
