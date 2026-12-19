
(() => {
  const V = document.getElementById('view'), track = V.querySelector('.pl-track'), film = V.querySelector('.pl-film');
  const count = V.querySelector('[data-count]'), prev = V.querySelector('.prev'), next = V.querySelector('.next');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  let set = [], at = 0;
  const mark = () => {
    count.textContent = `${at + 1} / ${set.length}`;
    prev.disabled = at === 0; next.disabled = at === set.length - 1;
    [...film.children].forEach((b, i) => b.setAttribute('aria-current', i === at));
    const b = film.children[at]; if (b) film.scrollTo({ left: b.offsetLeft - film.clientWidth / 2 + 36, behavior: calm });
  };
  const go = (i, how = calm) => { at = Math.max(0, Math.min(set.length - 1, i)); track.scrollTo({ left: at * track.clientWidth, behavior: how }); mark(); };
  const open = (group, i) => {
    set = GALLERY[group]; track.innerHTML = ''; film.innerHTML = '';
    set.forEach((p, n) => {
      const li = document.createElement('li'), im = new Image(p.w, p.h); im.src = p.src; im.alt = p.alt; im.loading = Math.abs(n - i) < 2 ? 'eager' : 'lazy'; li.append(im); track.append(li);
      const b = document.createElement('button'), t = new Image(); b.type = 'button'; b.setAttribute('aria-label', `Photo ${n + 1}`); t.src = p.src; t.alt = ''; t.loading = 'lazy'; b.append(t); b.onclick = () => go(n); film.append(b);
    });
    film.hidden = set.length < 2; V.showModal(); document.documentElement.style.overflow = 'hidden'; go(i, 'instant');
  };
  V.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
  V.querySelector('[data-close]').onclick = () => V.close();
  prev.onclick = () => go(at - 1); next.onclick = () => go(at + 1);
  V.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1); } });
  let wait; track.addEventListener('scroll', () => { clearTimeout(wait); wait = setTimeout(() => { const i = Math.round(track.scrollLeft / track.clientWidth); if (i !== at) { at = i; mark(); } }, 120); });
  addEventListener('resize', () => V.open && go(at, 'instant'));
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-g]'); if (b) open(b.dataset.g, +b.dataset.i);
    const d = e.target.closest('[data-info]'); if (d) { const p = document.getElementById(d.dataset.info); p.showModal(); p.querySelector('.pl-sheet').scrollTop = 0; }
    const x = e.target.closest('.pl-x'); if (x) x.closest('dialog').close();
    if (e.target.matches('dialog.pl-info')) { const r = e.target.getBoundingClientRect(); if (e.clientX < r.left) e.target.close(); }
    const j = e.target.closest('[data-jump]'); if (j) document.getElementById(j.dataset.jump).scrollIntoView({ behavior: calm, block: 'start' });
  });
  document.querySelectorAll('.pl-strip').forEach(s => {
    const th = s.querySelector('.pl-thumbs'), up = s.querySelector('.pl-arrow.up'), down = s.querySelector('.pl-arrow.down'); if (!up) return;
    const st = () => { up.disabled = th.scrollLeft < 4; down.disabled = th.scrollLeft + th.clientWidth > th.scrollWidth - 4; };
    up.onclick = () => th.scrollBy({ left: -th.clientWidth, behavior: calm }); down.onclick = () => th.scrollBy({ left: th.clientWidth, behavior: calm });
    th.addEventListener('scroll', st); addEventListener('resize', st); st();
  });
  // Versions and colours: each has its own name and photos on this page
  const pick = i => {
    document.querySelectorAll('[data-v]').forEach(e => { e.hidden = e.dataset.v !== String(i); });
    document.querySelectorAll('[data-pick]').forEach(e => e.setAttribute(e.getAttribute('role') === 'radio' ? 'aria-checked' : 'aria-pressed', e.dataset.pick === String(i)));
    V.querySelector('strong').textContent = NAMES[i]; V.setAttribute('aria-label', 'Photos of ' + NAMES[i]);
    document.querySelectorAll('.pl-card b').forEach(e => { e.textContent = NAMES[i]; });
    const s = document.querySelector('.pl-pick select'); if (s) s.value = i;
    dispatchEvent(new Event('resize'));
  };
  document.querySelectorAll('[data-pick]').forEach(e => { e.onclick = () => pick(e.dataset.pick); });
  const list = document.querySelector('.pl-pick select');
  if (list) list.onchange = () => { if (list.value.startsWith('http')) { location.href = list.value; list.value = 0; } else pick(list.value); };
  document.querySelectorAll('[data-country-pick]').forEach(p => { p.onchange = () => p.closest('dialog').querySelectorAll('[data-country]').forEach(u => { u.hidden = u.dataset.country !== p.value; }); });
  // New Gears: five slides stay mounted and move one place at a time; the one that leaves comes back with the next product.
  const G = document.querySelector('[data-gears]');
  if (G) {
    const strips = [...new Set([...G.querySelectorAll('[data-current]')].map(e => e.parentElement))].map(box => {
      const els = [...box.children].filter(e => e.hasAttribute('data-current'));
      return { els, place: els.map(e => e.style.transform), html: [2, 3, 0, 1].reduce((o, p, i) => (o[p] = els[i].innerHTML, o), {}) };
    });
    const n = 4, mod = x => ((x % n) + n) % n, dots = [...G.querySelectorAll('[aria-label^="Go to product"]')];
    const num = [...G.querySelectorAll('p')].find(p => /^0\d$/.test(p.textContent.trim()));
    let pos = 0;
    const draw = () => {
      strips.forEach(s => s.els.forEach((e, i) => {
        const on = i === 2; e.style.transform = s.place[i]; e.inert = !on; e.setAttribute('aria-hidden', !on); e.dataset.current = on;
        const copy = e.querySelector('.transition-opacity'); if (copy) copy.classList.toggle('opacity-0', !on);
      }));
      dots.forEach((d, i) => { const on = i === mod(pos); d.setAttribute('aria-current', on); d.className = 'size-4 cursor-pointer rounded-full transition-colors duration-500 ' + (on ? 'bg-dragon' : 'border border-[#151c21]'); });
      if (num) num.textContent = '0' + (mod(pos) + 1);
    };
    const step = d => {
      pos += d;
      strips.forEach(s => {
        const e = d > 0 ? s.els.shift() : s.els.pop();
        e.style.transition = 'none'; e.innerHTML = s.html[mod(pos + 2 * d)];
        d > 0 ? s.els.push(e) : s.els.unshift(e); requestAnimationFrame(() => requestAnimationFrame(() => { e.style.transition = ''; }));
      });
      draw();
    };
    G.querySelector('[aria-label="Next product"]').onclick = () => step(1);
    G.querySelector('[aria-label="Previous product"]').onclick = () => step(-1);
    dots.forEach((d, i) => { d.onclick = () => { const by = i - mod(pos); for (let k = 0; k < Math.abs(by); k++) step(Math.sign(by)); }; });
    let x0 = null; const area = G.querySelector('.touch-pan-y');
    area.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    area.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); });
    draw();
  }
  // See what we create: buttons scroll the posts; a post opens its video on YouTube.
  const W = document.querySelector('[data-social]');
  if (W) {
    const list = W.querySelector('[aria-label="Community posts"]'), b = W.querySelector('[aria-label="Previous posts"]'), f = W.querySelector('[aria-label="Next posts"]');
    const bar = W.querySelector('.bg-\\[\\#e60012\\].h-full');
    const st = () => {
      b.disabled = list.scrollLeft < 4; f.disabled = list.scrollLeft + list.clientWidth > list.scrollWidth - 4;
      if (bar) { bar.style.width = list.clientWidth / list.scrollWidth * 100 + '%'; bar.style.marginLeft = list.scrollLeft / list.scrollWidth * 100 + '%'; }
    };
    b.onclick = () => list.scrollBy({ left: -list.clientWidth, behavior: calm }); f.onclick = () => list.scrollBy({ left: list.clientWidth, behavior: calm });
    list.addEventListener('scroll', st); addEventListener('resize', st); st();
    [...list.querySelectorAll('button')].forEach((p, i) => { p.onclick = () => VIDEOS[i] && open2(VIDEOS[i]); });
  }
  function open2(u) { window.open(u, '_blank', 'noopener'); }
  // Footer lists on phones open and close; sign-up forms don't send from a sample.
  document.querySelectorAll('footer button[aria-controls]').forEach(t => {
    const p = document.getElementById(t.getAttribute('aria-controls')); if (!p) return;
    t.onclick = () => { const on = t.getAttribute('aria-expanded') !== 'true'; t.setAttribute('aria-expanded', on); p.inert = !on; p.style.gridTemplateRows = on ? '1fr' : '0fr'; p.style.opacity = on ? 1 : 0; };
  });
  document.querySelectorAll('form:not([method=dialog])').forEach(f => f.addEventListener('submit', e => e.preventDefault()));
})();
