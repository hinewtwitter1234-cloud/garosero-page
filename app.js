(() => {
  const P = window.PAGE, $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = calm ? 'auto' : 'smooth';
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const media = (item, i) => {
    const m = el('span', 'media');
    if (!item.video) { m.textContent = i + 1; return m; }
    const v = el('video');
    Object.assign(v, { src: item.video, muted: true, loop: true, playsInline: true, preload: 'metadata', controls: calm });
    m.append(v);
    return m;
  };

  document.title = P.brand;
  document.documentElement.style.setProperty('--accent', P.color);
  const words = { brand: P.brand, eyebrow: P.eyebrow, title: P.title, accent: P.titleAccent, lead: P.lead, footer: P.footer };
  for (const id in words) $(id).textContent = words[id];

  const rail = $('rail'), nav = $('nav'), stage = $('stage'), parts = [];
  P.items.forEach((item, i) => {
    const card = el('button', 'card');
    card.type = 'button';
    const body = el('span', 'body');
    body.append(el('small', '', item.name), el('strong', '', item.title));
    card.append(media(item, i), body);
    card.onclick = () => go(i);
    rail.append(card);

    const tab = el('button', '', item.name);
    tab.type = 'button';
    tab.onclick = () => go(i);
    nav.append(tab);

    const part = el('section', 'part');
    const list = el('ol');
    item.steps.forEach(s => list.append(el('li', '', s)));
    part.append(el('h2', '', item.title), el('p', '', item.text), list);
    $('texts').append(part);
    parts.push(part);
  });

  // 가로: 카드 넘기기
  const step = () => rail.firstElementChild.offsetWidth + 18;
  $('prev').onclick = () => rail.scrollBy({ left: -step(), behavior });
  $('next').onclick = () => rail.scrollBy({ left: step(), behavior });
  const arrows = () => {
    $('prev').disabled = rail.scrollLeft < 4;
    $('next').disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 4;
  };
  rail.addEventListener('scroll', arrows, { passive: true });

  // 세로: 화면에 온 단계 보여 주기
  const line = () => {
    const narrow = matchMedia('(max-width: 800px)').matches;
    const top = narrow ? nav.offsetHeight + stage.parentElement.offsetHeight : nav.offsetHeight;
    return (top + innerHeight) / 2;
  };
  function go(i) {
    const r = parts[i].getBoundingClientRect();
    scrollTo({ top: scrollY + r.top + r.height / 2 - line(), behavior });
  }
  let now = -1;
  const update = () => {
    const mid = line();
    let best = 0, gap = Infinity;
    parts.forEach((p, i) => {
      const r = p.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid);
      if (d < gap) { gap = d; best = i; }
    });
    if (best === now) return;
    now = best;
    parts.forEach((p, i) => p.classList.toggle('on', i === best));
    [...nav.children].forEach((b, i) => b.setAttribute('aria-current', i === best));
    const tab = nav.children[best];
    nav.scrollTo({ left: tab.offsetLeft - nav.clientWidth / 2 + tab.offsetWidth / 2, behavior });
    stage.replaceChildren(media(P.items[best], best));
    const v = stage.querySelector('video');
    if (v && !calm) v.play().catch(() => {});
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', () => { arrows(); update(); });
  arrows(); update();

  // 카드 영상은 보일 때만 재생
  if (!calm) {
    const io = new IntersectionObserver(es => es.forEach(e =>
      e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()));
    rail.querySelectorAll('video').forEach(v => io.observe(v));
  }
})();
