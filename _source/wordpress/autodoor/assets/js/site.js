(function () {
  'use strict';
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var cfg = window.AUTODOOR || {};
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Menu */
  var burger = $('[data-menu]'), nav = $('#nav');
  if (burger) {
    var setNav = function (open) { nav.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open); };
    burger.addEventListener('click', function () { setNav(!nav.classList.contains('is-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a[href]:not([href="#"])')) setNav(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setNav(false); burger.focus(); } });
  }
  $$('.menu > .menu-item-has-children').forEach(function (li) {
    var a = $('a', li);
    var open = function (on) { li.classList.toggle('is-open', on); a.setAttribute('aria-expanded', on); };
    open(false);
    if (a.getAttribute('href') === '#') { a.setAttribute('role', 'button'); a.addEventListener('click', function (e) { e.preventDefault(); open(!li.classList.contains('is-open')); }); }
    li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) open(false); });
    li.addEventListener('keydown', function (e) { if (e.key === 'Escape') { open(false); a.focus(); } });
  });

  /* Hero film: the doors close and open in a loop. The still picture stays for reduced motion, data saver and slow connections. */
  var film = $('[data-film]'), net = navigator.connection || {};
  if (film && !calm && !net.saveData && !/2g|3g/.test(net.effectiveType || '')) {
    var play = function () { var p = film.play(); if (p) p.then(function () { film.classList.add('is-on'); }, function () {}); };
    var roll = function () {
      film.src = window.innerWidth > 760 ? film.dataset.film : film.dataset.filmSmall; film.load();
      new IntersectionObserver(function (es) { if (es[0].isIntersecting) play(); else film.pause(); }).observe(film);
    };
    if (document.readyState === 'complete') roll(); else window.addEventListener('load', roll);
  }

  /* Once the first screen is done, fetch the remaining photos so scrolling never meets an empty box. */
  if (!net.saveData && !/2g|3g/.test(net.effectiveType || '')) window.addEventListener('load', function () {
    setTimeout(function () { $$('img[loading="lazy"]').forEach(function (i) { i.loading = 'eager'; }); }, 900);
  });

  /* Walk-in showroom */
  var tour = $('[data-tour-dialog]');
  if (tour && cfg.tour) (function () {
    var view = null, loading = null, from = null, data = JSON.parse($('[data-tour-data]', tour).textContent);
    if (cfg.tourBase) data.base = cfg.tourBase;
    data.lite = window.innerWidth < 760;
    var script = function () {
      return loading || (loading = new Promise(function (ok, no) { var s = document.createElement('script'); s.src = cfg.tour; s.onload = ok; s.onerror = function () { loading = null; no(); }; document.head.appendChild(s); }));
    };
    var start = function (name) {
      from = document.activeElement; tour.showModal(); document.documentElement.classList.add('is-touring'); $('[data-error]', tour).hidden = true;
      if (!history.state || !history.state.tour) history.pushState({ tour: 1 }, '');
      if (location.protocol === 'file:') { tour.classList.add('is-flat'); $('[data-error]', tour).textContent = 'The 3D view works once the website is online.'; $('[data-error]', tour).hidden = false; return; }
      script().then(function () {
        view = view || window.AutoDoorTour(tour, data);
        if (!view) { tour.classList.add('is-flat'); $('[data-error]', tour).textContent = 'This browser cannot show the 3D view. The drawings on the page show every door.'; $('[data-error]', tour).hidden = false; return; }
        view.enter(name); $('[data-view]', tour).focus({ preventScroll: true });
      }, function () { $('[data-error]', tour).hidden = false; });
    };
    $$('[data-tour]').forEach(function (b) {
      b.addEventListener('click', function () { start(b.dataset.tour); });
      b.addEventListener('pointerenter', function () { script().catch(function () {}); }, { once: true });
    });
    // Get the viewer and the first view ready as the visitor scrolls near, so stepping inside feels instant.
    if ('IntersectionObserver' in window && location.protocol !== 'file:' && !net.saveData) {
      var near = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; near.disconnect(); script().catch(function () {}); new Image().src = data.base + 'pano/centre-s.webp?' + data.ver; }, { rootMargin: '300px 0px' });
      near.observe($('#doors-3d'));
    }
    var leave = function () { if (tour.open) tour.close(); };
    $('[data-close]', tour).addEventListener('click', leave);
    tour.addEventListener('close', function () { document.documentElement.classList.remove('is-touring'); if (history.state && history.state.tour) history.back(); if (from && from.focus) from.focus({ preventScroll: true }); });
    window.addEventListener('popstate', leave);
    $('[data-link]', tour).addEventListener('click', function () { history.replaceState(null, ''); from = null; leave(); });
  })();

  /* Industries: turn the list into tabs */
  $$('.ind__items').forEach(function (root, n) {
    var items = $$('.ind__item', root), list = document.createElement('div');
    if (items.length < 2) return;
    list.className = 'ind__nav'; list.setAttribute('role', 'tablist'); list.setAttribute('aria-label', 'Buildings');
    var tabs = items.map(function (item, i) {
      var b = document.createElement('button'); b.type = 'button'; b.id = 'ind-' + n + '-' + i;
      b.textContent = $('h3', item).textContent; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', b.id + '-p');
      item.id = b.id + '-p'; item.setAttribute('role', 'tabpanel'); item.setAttribute('aria-labelledby', b.id);
      list.appendChild(b); return b;
    });
    var show = function (i, focus) {
      tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; items[k].hidden = k !== i; });
      if (focus) tabs[i].focus({ preventScroll: true });
      if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: tabs[i].offsetLeft - list.offsetLeft - 20, behavior: calm ? 'auto' : 'smooth' });
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(i); });
      t.addEventListener('keydown', function (e) {
        var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (d) { e.preventDefault(); show((i + d + tabs.length) % tabs.length, true); }
      });
    });
    root.insertBefore(list, root.firstChild); root.classList.add('is-tabs'); show(0);
  });

  /* Quote form: one question at a time */
  var form = $('[data-quote-form]');
  if (form) (function () {
    var bar = $('[data-bar]', form), marks = $$('li', bar), back = $('[data-back]', form), next = $('[data-next]', form), send = $('[data-send]', form);
    var navRow = $('.qf__nav', form), done = $('[data-done]', form), fail = $('[data-fail]', form), all = $$('.step', form), at = 0;
    var value = function (name) { var i = $('input[name="' + name + '"]:checked', form); return i ? i.value : ''; };
    var need = function () { return value('need'); };
    var name = function (i) { return ['need', 'detail_' + need(), 'place'][i]; };
    var step = function (i) { return i === 1 ? $('.step[data-for="' + need() + '"]', form) : $('.step[data-step="' + ['need', 'detail', 'place', 'contact'][i] + '"]', form); };
    var answered = function (i) { return i < 3 && !!value(name(i)); };
    var reach = function () { var i = 0; while (i < 3 && answered(i)) i++; return i; };

    var go = function (i, move) {
      at = Math.min(i, reach());
      all.forEach(function (s) { s.hidden = s !== step(at); });
      marks.forEach(function (li, k) {
        li.className = k < at ? 'is-done' : k === at ? 'is-now' : '';
        var b = $('button', li); b.disabled = k > reach() || k === at;
        if (k === at) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      });
      back.hidden = at === 0; send.hidden = at !== 3; next.hidden = at === 3 || !answered(at); fail.hidden = true;
      if (move) {
        var l = $('legend', step(at)); l.tabIndex = -1; l.focus({ preventScroll: true });
        var y = form.getBoundingClientRect().top, head = $('.top').offsetHeight;
        if (y < head || y > window.innerHeight * 0.6) window.scrollTo({ top: window.pageYOffset + y - head - 12, behavior: calm ? 'auto' : 'smooth' });
      }
    };

    all.slice(0, -1).forEach(function (s) {
      s.addEventListener('change', function (e) {
        if (e.target.name === 'need') $$('input[name^="detail_"]', form).forEach(function (i) { i.checked = false; });
        next.hidden = false;
      });
      // A tap or mouse click moves on by itself. Arrow keys only select, so keyboard users are not rushed.
      s.addEventListener('click', function (e) {
        if (e.target.type === 'radio' && e.detail > 0) { var from = at; setTimeout(function () { if (at === from) go(from + 1, true); }, calm ? 0 : 260); }
      });
      s.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.type === 'radio') { e.preventDefault(); if (!e.target.checked) { e.target.checked = true; e.target.dispatchEvent(new Event('change', { bubbles: true })); } go(at + 1, true); } });
    });
    next.addEventListener('click', function () { go(at + 1, true); });
    back.addEventListener('click', function () { go(at - 1, true); });
    marks.forEach(function (li, k) { $('button', li).addEventListener('click', function () { go(k, true); }); });

    var preset = function (query, move) {
      var q = new URLSearchParams(query), n = q.get('need'), d = q.get('detail'), radio = n && form.querySelector('input[name="need"][value="' + CSS.escape(n) + '"]');
      if (!radio) { if (move) go(at, false); return; }
      done.hidden = true; bar.hidden = navRow.hidden = false;
      if (!radio.checked) { radio.checked = true; $$('input[name^="detail_"]', form).forEach(function (i) { i.checked = false; }); }
      var sub = d && form.querySelector('input[name="detail_' + CSS.escape(n) + '"][value="' + CSS.escape(d) + '"]');
      if (sub) sub.checked = true;
      go(sub ? 2 : 1, false);
    };
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href*="#quote"]');
      if (!a || a.pathname !== location.pathname || e.metaKey || e.ctrlKey) return;
      e.preventDefault(); preset(a.search, true);
      var narrow = a.search && window.innerWidth <= 1080, to = narrow ? form : $('#quote');
      window.scrollTo({ top: window.pageYOffset + to.getBoundingClientRect().top - $('.top').offsetHeight - (narrow ? 12 : 0), behavior: calm ? 'auto' : 'smooth' });
      setTimeout(function () { var s = step(at); if (s && !s.hidden) { var l = $('legend', s); l.tabIndex = -1; l.focus({ preventScroll: true }); } }, calm ? 0 : 500);
    });

    // Same rule as autodoor_clean_phone() in inc/quote.php: a mobile (04) or a NSW landline (02).
    var phone = function (raw) {
      var n = raw.replace(/[\s().-]/g, '').replace(/^(?:\+?61|0061)0?/, '0');
      if (/^04\d{8}$/.test(n)) return n.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3');
      return /^02[3-9]\d{7}$/.test(n) ? n.replace(/^(\d{2})(\d{4})(\d{4})$/, '$1 $2 $3') : '';
    };
    var ok = function (input) {
      var good = input.checkValidity();
      if (input.name === 'phone') good = !!phone(input.value);
      if (input.required && !input.value.trim()) good = false;
      if (input.type === 'file' && input.files[0]) good = input.files[0].size <= 8 * 1048576;
      input.closest('p').classList.toggle('is-bad', !good); input.setAttribute('aria-invalid', !good);
      return good;
    };
    var fields = $$('.fields input', form);
    fields.forEach(function (i) {
      i.addEventListener('blur', function () { if (i.value && ok(i) && i.name === 'phone') i.value = phone(i.value); });
      i.addEventListener('input', function () { if (i.closest('.is-bad')) ok(i); });
    });

    var summary = function () {
      var rows = [0, 1, 2].map(function (i) { var r = $('input[name="' + name(i) + '"]:checked', form); return [$('button', marks[i]).textContent, r.dataset.label]; });
      rows.push(['Phone', form.elements.phone.value.trim()], ['Postcode', form.elements.postcode.value.trim()]);
      var dl = $('[data-done-list]', form); dl.textContent = '';
      rows.forEach(function (r) { var dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = r[0]; dd.textContent = r[1]; dl.appendChild(dt); dl.appendChild(dd); });
    };
    var finish = function (preview) {
      summary();
      $('[data-done-title]', form).textContent = preview ? 'This is a preview' : 'Thanks, ' + form.elements.name.value.trim().split(' ')[0] + '. We have your request.';
      $('[data-done-text]', form).textContent = preview ? 'Nothing was sent. On the WordPress site this goes to the right department and is saved in the dashboard.' : 'We will call you on the number below.';
      all.forEach(function (s) { s.hidden = true; }); bar.hidden = navRow.hidden = true; done.hidden = false; done.focus();
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (at < 3) { if (answered(at)) go(at + 1, true); return; }
      var bad = fields.filter(function (i) { return i.name !== 'website' && !ok(i); });
      if (bad.length) { bad[0].focus(); return; }
      form.elements.phone.value = phone(form.elements.phone.value);
      if (!cfg.endpoint) { finish(true); return; }
      var label = send.textContent; send.disabled = true; send.textContent = 'Sending...'; fail.hidden = true;
      fetch(cfg.endpoint, { method: 'POST', body: new FormData(form) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.ok) throw new Error(j.message || ''); }); })
        .then(function () { finish(false); })
        .catch(function (err) { fail.textContent = (err.message && err.name !== 'TypeError' ? err.message : 'That did not send. Check your connection and try again, or call us.'); fail.hidden = false; })
        .then(function () { send.disabled = false; send.textContent = label; });
    });
    $('[data-again]', form).addEventListener('click', function () { form.reset(); done.hidden = true; bar.hidden = navRow.hidden = false; go(0, true); });

    form.noValidate = true; form.classList.add('is-steps'); bar.hidden = false; go(0, false);
    if (form.dataset.need) preset('need=' + form.dataset.need, false);
    if (/[?&]need=/.test(location.search)) preset(location.search, false);

    var dock = $('.dock');
    if (dock && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { dock.classList.toggle('is-away', es[0].isIntersecting); }, { rootMargin: '0px 0px -25% 0px' }).observe($('#quote'));
  })();

  /* Articles: contents list that follows the reader */
  var toc = $('[data-toc]'), prose = $('[data-prose]');
  if (toc && prose) {
    var heads = $$('h2', prose);
    if (heads.length > 2) {
      var ol = $('ol', toc), links = {};
      heads.forEach(function (h, i) {
        h.id = h.id || 'part-' + (i + 1);
        var li = document.createElement('li'), a = document.createElement('a'); a.href = '#' + h.id; a.textContent = h.textContent; li.appendChild(a); ol.appendChild(li); links[h.id] = a;
      });
      toc.hidden = false;
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { Object.keys(links).forEach(function (k) { links[k].classList.toggle('is-now', k === e.target.id); }); } }); }, { rootMargin: '-100px 0px -65% 0px' });
        heads.forEach(function (h) { io.observe(h); });
      }
    }
  }
})();
