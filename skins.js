/* nateware.md · OS skins
   Loaded synchronously in <head> so the right skin is applied before first paint;
   everything that touches the page body waits for DOMContentLoaded. */
(() => {
  const DEFAULT_SKIN = 'winxp';

  // f = family (shared chrome), dark = skin has a dark mode
  const SKINS = [
    { id: 'win1',     os: 'win', f: 'w-early',    year: 1985, name: 'Windows 1.0',  short: 'Win 1.0' },
    { id: 'win2',     os: 'win', f: 'w-early',    year: 1987, name: 'Windows 2.0',  short: 'Win 2.0' },
    { id: 'win3',     os: 'win', f: 'w-31',       year: 1992, name: 'Windows 3.1',  short: 'Win 3.1', aka: '3.0 3.x' },
    { id: 'win95',    os: 'win', f: 'w-9x',       year: 1995, name: 'Windows 95',   short: 'Win 95' },
    { id: 'win98',    os: 'win', f: 'w-9x',       year: 1998, name: 'Windows 98',   short: 'Win 98' },
    { id: 'win2000',  os: 'win', f: 'w-9x',       year: 2000, name: 'Windows 2000', short: 'Win 2000' },
    { id: 'winme',    os: 'win', f: 'w-9x',       year: 2000, name: 'Windows Me',   short: 'Win Me', aka: 'millennium' },
    { id: 'winxp',    os: 'win', f: 'w-xp',       year: 2001, name: 'Windows XP',   short: 'Win XP', aka: 'luna' },
    { id: 'vista',    os: 'win', f: 'w-aero',     year: 2007, name: 'Windows Vista', short: 'Vista', aka: 'aero' },
    { id: 'win7',     os: 'win', f: 'w-aero',     year: 2009, name: 'Windows 7',    short: 'Win 7', aka: 'aero' },
    { id: 'win8',     os: 'win', f: 'w-metro',    year: 2012, name: 'Windows 8',    short: 'Win 8', aka: 'metro' },
    { id: 'win81',    os: 'win', f: 'w-metro',    year: 2013, name: 'Windows 8.1',  short: 'Win 8.1', aka: 'metro' },
    { id: 'win10',    os: 'win', f: 'w-10',       year: 2015, name: 'Windows 10',   short: 'Win 10', dark: true },
    { id: 'win11',    os: 'win', f: 'w-11',       year: 2021, name: 'Windows 11',   short: 'Win 11', dark: true },

    { id: 'sys1',     os: 'mac', f: 'm-mono',     year: 1984, name: 'System 1',     short: 'System 1', aka: 'macintosh' },
    { id: 'sys2',     os: 'mac', f: 'm-mono',     year: 1985, name: 'System 2',     short: 'System 2' },
    { id: 'sys3',     os: 'mac', f: 'm-mono',     year: 1986, name: 'System 3',     short: 'System 3' },
    { id: 'sys4',     os: 'mac', f: 'm-mono',     year: 1987, name: 'System 4',     short: 'System 4' },
    { id: 'sys5',     os: 'mac', f: 'm-mono',     year: 1987, name: 'System 5',     short: 'System 5' },
    { id: 'sys6',     os: 'mac', f: 'm-mono',     year: 1988, name: 'System 6',     short: 'System 6' },
    { id: 'sys7',     os: 'mac', f: 'm-sys7',     year: 1991, name: 'System 7',     short: 'System 7' },
    { id: 'os8',      os: 'mac', f: 'm-platinum', year: 1997, name: 'Mac OS 8',     short: 'Mac OS 8', aka: 'platinum' },
    { id: 'os9',      os: 'mac', f: 'm-platinum', year: 1999, name: 'Mac OS 9',     short: 'Mac OS 9', aka: 'platinum' },
    { id: 'cheetah',  os: 'mac', f: 'm-aqua',     year: 2001, name: 'Mac OS X 10.0 Cheetah',   short: 'Cheetah',  aka: 'aqua osx' },
    { id: 'puma',     os: 'mac', f: 'm-aqua',     year: 2001, name: 'Mac OS X 10.1 Puma',      short: 'Puma',     aka: 'aqua osx' },
    { id: 'jaguar',   os: 'mac', f: 'm-aqua',     year: 2002, name: 'Mac OS X 10.2 Jaguar',    short: 'Jaguar',   aka: 'aqua osx' },
    { id: 'panther',  os: 'mac', f: 'm-metal',    year: 2003, name: 'Mac OS X 10.3 Panther',   short: 'Panther',  aka: 'brushed metal osx' },
    { id: 'tiger',    os: 'mac', f: 'm-aqua',     year: 2005, name: 'Mac OS X 10.4 Tiger',     short: 'Tiger',    aka: 'aqua osx' },
    { id: 'leopard',  os: 'mac', f: 'm-leopard',  year: 2007, name: 'Mac OS X 10.5 Leopard',   short: 'Leopard',  aka: 'osx' },
    { id: 'snowleopard', os: 'mac', f: 'm-leopard', year: 2009, name: 'Mac OS X 10.6 Snow Leopard', short: 'Snow Leopard', aka: 'osx' },
    { id: 'lion',     os: 'mac', f: 'm-leopard',  year: 2011, name: 'Mac OS X 10.7 Lion',      short: 'Lion',     aka: 'osx' },
    { id: 'mountainlion', os: 'mac', f: 'm-leopard', year: 2012, name: 'OS X 10.8 Mountain Lion', short: 'Mountain Lion', aka: 'osx' },
    { id: 'mavericks', os: 'mac', f: 'm-leopard', year: 2013, name: 'OS X 10.9 Mavericks',     short: 'Mavericks', aka: 'osx' },
    { id: 'yosemite', os: 'mac', f: 'm-flat',     year: 2014, name: 'OS X 10.10 Yosemite',     short: 'Yosemite', aka: 'osx' },
    { id: 'elcapitan', os: 'mac', f: 'm-flat',    year: 2015, name: 'OS X 10.11 El Capitan',   short: 'El Capitan', aka: 'osx' },
    { id: 'sierra',   os: 'mac', f: 'm-flat',     year: 2016, name: 'macOS 10.12 Sierra',      short: 'Sierra' },
    { id: 'highsierra', os: 'mac', f: 'm-flat',   year: 2017, name: 'macOS 10.13 High Sierra', short: 'High Sierra' },
    { id: 'mojave',   os: 'mac', f: 'm-flat',     year: 2018, name: 'macOS 10.14 Mojave',      short: 'Mojave',   dark: true },
    { id: 'catalina', os: 'mac', f: 'm-flat',     year: 2019, name: 'macOS 10.15 Catalina',    short: 'Catalina', dark: true },
    { id: 'bigsur',   os: 'mac', f: 'm-modern',   year: 2020, name: 'macOS 11 Big Sur',        short: 'Big Sur',  dark: true },
    { id: 'monterey', os: 'mac', f: 'm-modern',   year: 2021, name: 'macOS 12 Monterey',       short: 'Monterey', dark: true },
    { id: 'ventura',  os: 'mac', f: 'm-modern',   year: 2022, name: 'macOS 13 Ventura',        short: 'Ventura',  dark: true },
    { id: 'sonoma',   os: 'mac', f: 'm-modern',   year: 2023, name: 'macOS 14 Sonoma',         short: 'Sonoma',   dark: true },
    { id: 'sequoia',  os: 'mac', f: 'm-modern',   year: 2024, name: 'macOS 15 Sequoia',        short: 'Sequoia',  dark: true },
    { id: 'tahoe',    os: 'mac', f: 'm-glass',    year: 2025, name: 'macOS 26 Tahoe',          short: 'Tahoe',    dark: true, aka: 'liquid glass' },
  ];
  const byId = Object.fromEntries(SKINS.map(s => [s.id, s]));
  const html = document.documentElement;

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
  };

  const themePref = () =>
    store.get('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  // ?skin=win95 in the URL wins over the saved choice (handy for sharing a look)
  const fromUrl = new URLSearchParams(location.search).get('skin');
  let current = byId[fromUrl] || byId[store.get('skin')] || byId[DEFAULT_SKIN];

  function setAttrs(s) {
    html.dataset.skin = s.id;
    html.dataset.f = s.f;
    html.dataset.os = s.os;
    if (s.dark) html.dataset.dark = '';
    else delete html.dataset.dark;
    html.dataset.theme = s.dark ? themePref() : 'light';
  }
  setAttrs(current);

  document.addEventListener('DOMContentLoaded', boot);

  function boot() {
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

    const desktop = $('#desktop');
    const workspace = $('#workspace');
    const win = $('#win');
    const titlebar = $('#titlebar');
    const menu = $('#skinMenu');
    const search = $('#smSearch');
    const taskBtn = $('#taskBtn');
    const triggers = $$('[data-open-skins]');

    /* ── build the picker ── */
    const lists = { win: $('#smWin'), mac: $('#smMac') };
    const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    for (const s of SKINS) {
      const li = document.createElement('li');
      li.innerHTML =
        `<button class="sm-item" type="button" data-pick="${s.id}" data-wp="${s.id}">` +
          `<span class="sm-ico" aria-hidden="true"></span>` +
          `<span class="sm-txt"><span class="sm-name">${esc(s.name)}</span>` +
          `<span class="sm-short" aria-hidden="true">${esc(s.short)}</span>` +
          `<span class="sm-year">${s.year}</span></span>` +
        `</button>`;
      li.dataset.search = `${s.name} ${s.short} ${s.year} ${s.aka || ''} ${s.os === 'mac' ? 'mac apple' : 'windows microsoft'}`.toLowerCase();
      lists[s.os].appendChild(li);
    }
    $('#smCount').textContent = `${SKINS.length} skins`;

    /* ── apply a skin ── */
    function apply(id, { save = false, animate = false } = {}) {
      const s = byId[id] || byId[DEFAULT_SKIN];
      current = s;
      setAttrs(s);
      desktop.dataset.wp = s.id;
      $$('[data-skin-name]').forEach(el => (el.textContent = s.name));
      $$('[data-skin-short]').forEach(el => (el.textContent = s.short));
      $$('.sm-item').forEach(b => b.setAttribute('aria-current', String(b.dataset.pick === s.id)));
      if (save) store.set('skin', s.id);
      if (animate) {
        desktop.classList.remove('switching');
        void desktop.offsetWidth; // restart the animation
        desktop.classList.add('switching');
      }
      resetDrag();
      tick();
      requestAnimationFrame(renderGutter);
    }

    /* ── picker open / close / filter ── */
    const isOpen = () => !menu.hidden;
    function openMenu() {
      menu.hidden = false;
      triggers.forEach(t => t.setAttribute('aria-expanded', 'true'));
      search.value = '';
      filter('');
      const cur = $('.sm-item[aria-current="true"]', menu);
      requestAnimationFrame(() => {
        cur?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        const fine = matchMedia('(pointer: fine)').matches;
        if (fine && search.offsetParent) search.focus({ preventScroll: true });
        else cur?.focus({ preventScroll: true });
      });
    }
    function closeMenu(refocus) {
      if (!isOpen()) return;
      menu.hidden = true;
      triggers.forEach(t => t.setAttribute('aria-expanded', 'false'));
      if (refocus) (triggers.find(t => t.offsetParent) || win).focus?.({ preventScroll: true });
    }
    function filter(q) {
      q = q.trim().toLowerCase();
      for (const li of $$('.sm-list li', menu)) li.hidden = !!q && !li.dataset.search.includes(q);
      for (const col of $$('.sm-col', menu)) col.hidden = !$$('li:not([hidden])', col).length;
    }

    triggers.forEach(t =>
      t.addEventListener('click', e => {
        e.stopPropagation();
        isOpen() ? closeMenu() : openMenu();
      })
    );
    menu.addEventListener('click', e => {
      const pick = e.target.closest('[data-pick]');
      if (pick) {
        apply(pick.dataset.pick, { save: true, animate: true });
        closeMenu(true);
        return;
      }
      if (e.target.closest('[data-close]')) closeMenu(true);
    });
    search.addEventListener('input', () => filter(search.value));
    search.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const first = $('.sm-list li:not([hidden]) .sm-item', menu);
        if (first) first.click();
      }
    });
    document.addEventListener('pointerdown', e => {
      if (isOpen() && !menu.contains(e.target) && !e.target.closest('[data-open-skins]')) closeMenu();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && isOpen()) {
        closeMenu(true);
        return;
      }
      // arrow keys move through visible skins
      if (isOpen() && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
        const items = $$('.sm-list li:not([hidden]) .sm-item', menu).filter(b => b.offsetParent);
        if (!items.length) return;
        e.preventDefault();
        const i = items.indexOf(document.activeElement);
        const next = e.key === 'ArrowDown' ? (i + 1) % items.length : (i <= 0 ? items.length - 1 : i - 1);
        items[next].focus();
      }
    });
    // Windows 8 start screen scrolls sideways with a normal mouse wheel
    const cols = $('.sm-cols', menu);
    cols.addEventListener('wheel', e => {
      if (html.dataset.f !== 'w-metro' || innerWidth <= 640) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        cols.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    }, { passive: false });

    /* ── light / dark (only for skins that had a dark mode) ── */
    $$('[data-theme-toggle]').forEach(b =>
      b.addEventListener('click', () => {
        const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
        store.set('theme', next);
        html.dataset.theme = next;
      })
    );

    /* ── window controls ── */
    const isMin = () => win.classList.contains('is-min');
    function minimize() {
      win.classList.add('is-min');
      taskBtn.classList.remove('is-active');
    }
    function restore() {
      win.classList.remove('is-min');
      taskBtn.classList.add('is-active');
      requestAnimationFrame(renderGutter);
    }
    function toggleMax() {
      desktop.classList.toggle('is-max');
      resetDrag();
      requestAnimationFrame(renderGutter);
    }
    $$('[data-act]').forEach(b =>
      b.addEventListener('click', e => {
        e.stopPropagation();
        b.dataset.act === 'max' ? toggleMax() : minimize();
      })
    );
    $$('[data-restore]').forEach(b => b.addEventListener('click', restore));
    taskBtn.addEventListener('click', () => (isMin() ? restore() : minimize()));
    titlebar.addEventListener('dblclick', e => {
      if (!e.target.closest('button')) toggleMax();
    });

    /* ── drag the window by its title bar (mouse, roomy screens) ── */
    let dx = 0, dy = 0, drag = null;
    function setOffset() {
      win.style.setProperty('--dx', dx + 'px');
      win.style.setProperty('--dy', dy + 'px');
    }
    function resetDrag() {
      dx = dy = 0;
      setOffset();
    }
    titlebar.addEventListener('pointerdown', e => {
      if (e.button !== 0 || e.pointerType === 'touch' || e.target.closest('button')) return;
      if (desktop.classList.contains('is-max') || innerWidth < 900) return;
      const r = win.getBoundingClientRect();
      drag = { sx: e.clientX - dx, sy: e.clientY - dy, left: r.left - dx, top: r.top - dy, w: r.width };
      titlebar.setPointerCapture(e.pointerId);
      win.classList.add('is-dragging');
    });
    titlebar.addEventListener('pointermove', e => {
      if (!drag) return;
      const ws = workspace.getBoundingClientRect();
      const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
      dx = clamp(e.clientX - drag.sx, ws.left - drag.left - drag.w + 140, ws.right - drag.left - 140);
      dy = clamp(e.clientY - drag.sy, ws.top - drag.top, ws.bottom - drag.top - 48);
      setOffset();
    });
    const endDrag = () => {
      drag = null;
      win.classList.remove('is-dragging');
    };
    titlebar.addEventListener('pointerup', endDrag);
    titlebar.addEventListener('pointercancel', endDrag);
    addEventListener('resize', resetDrag);

    /* ── clocks ── */
    const clocks = $$('[data-clock]');
    function tick() {
      const d = new Date();
      const time = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      const f = current.f;
      let pre = '', sub = '';
      if (['w-aero', 'w-metro', 'w-10', 'w-11'].includes(f)) sub = d.toLocaleDateString();
      if (['m-aqua', 'm-metal', 'm-leopard'].includes(f)) pre = d.toLocaleDateString([], { weekday: 'short' });
      if (['m-flat', 'm-modern', 'm-glass'].includes(f))
        pre = d.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' }).replace(',', '');
      for (const c of clocks) {
        c.innerHTML =
          (pre ? `<span class="ck-x">${pre}&nbsp;</span>` : '') +
          `<span class="ck-t">${time}</span>` +
          (sub ? `<span class="ck-d">${sub}</span>` : '');
      }
    }
    setInterval(tick, 15000);

    /* ── markdown "last commit" + line numbers ── */
    const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    const now = new Date();
    $('#lastCommit').textContent =
      `${now.getFullYear()}-${months[now.getMonth()]}-${String(now.getDate()).padStart(2, '0')}`;

    const content = $('#mdContent');
    const gutter = $('#gutter');
    function renderGutter() {
      const count = Math.ceil(content.offsetHeight / 23.8);
      if (gutter.childElementCount === count) return;
      const frag = document.createDocumentFragment();
      for (let i = 1; i <= count; i++) {
        const ln = document.createElement('div');
        ln.className = 'ln';
        ln.textContent = i;
        frag.appendChild(ln);
      }
      gutter.replaceChildren(frag);
    }
    if ('ResizeObserver' in window) new ResizeObserver(renderGutter).observe(content);
    else addEventListener('resize', renderGutter);
    document.fonts?.ready.then(renderGutter);

    apply(current.id);
  }
})();
