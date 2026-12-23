{
  // Остальные сайты. Чтобы добавить работу, допиши строку и положи снимок в media/
  const B = 'https://bebra8822-stack.github.io/';
  const SITES = [
    ['hotel', 'Гостиница «Магнолия»', 'Работающий сайт', 'https://magnolia-ikryanoe.netlify.app', 'Гость выбирает даты и номер, бронь попадает в таблицу, а заявка уходит в WhatsApp.'],
    ['astmart', '«Астмарт»', 'Работающий сайт', 'https://astmart.netlify.app', 'Витрина магазина бытовых товаров, которая ведёт покупателя на Wildberries.'],
    ['ivushka', 'База отдыха «Ивушка»', 'Демо, не заказ', B + 'ivushka/', 'Дома, беседки у воды и бассейн: каждый формат отдыха отдельно и с кнопкой брони.'],
    ['kamyshovy-rai', '«Камышовый рай»', 'Демо, не заказ', B + 'kamyshovy-rai/', 'Рыболовная база в дельте Волги: домики, лодки, егерь и цены на одной странице.']
  ];
  document.getElementById('grid').innerHTML = SITES.map(([img, name, tag, url, text]) =>
    `<article><a class="shot" href="${url}"><img src="media/${img}.webp" width="1600" height="1000" loading="lazy" alt="Сайт: ${name}"></a><h3>${name}</h3><p class="tag">${tag}</p><p>${text}</p><a class="link" href="${url}">Открыть сайт</a></article>`).join('');

  // Стройка по прокрутке: 118 кадров, 4 кадра на секунду ролика
  const N = 118, $ = id => document.getElementById(id);
  const cv = $('cv'), cx = cv.getContext('2d'), sec = $('build'), stage = cv.parentElement;
  const STEPS = [[0, 'Пустой участок'], [11, 'Сваи и рама'], [27, 'Кран ставит дом'], [40, 'Рядом встаёт баня'], [54, 'Раскатывают газон'], [71, 'Ложится дорожка'], [87, 'Посадки и фонари'], [98, 'Вечер, свет в окнах']];
  const im = [];
  let shown = -1, busy = false;
  const ready = i => im[i] && im[i].complete && im[i].naturalWidth;
  function draw() {
    busy = false;
    const p = Math.min(1, Math.max(0, scrollY / (sec.offsetHeight - innerHeight)));
    const f = Math.min(N - 1, Math.round(p * 1.06 * (N - 1)));
    let k = f;
    for (let d = 0; d < N; d++) { if (ready(f - d)) { k = f - d; break; } if (ready(f + d)) { k = f + d; break; } }
    if (k !== shown && ready(k)) { cx.drawImage(im[k], 0, 0, cv.width, cv.height); shown = k; }
    const night = f >= 101;
    stage.classList.toggle('night', night);
    $('h').textContent = night ? 'Готово. А участок всё ещё пустой' : 'Показываю дом, которого ещё нет';
    $('sub').textContent = night ? 'Такой ролик можно показать покупателю до начала стройки.' : 'Делаю ролики для тех, кто строит. А ещё сайты, игры и анимацию.';
    $('step').textContent = STEPS.filter(s => s[0] <= f).pop()[1];
    $('bar').style.transform = `scaleX(${f / (N - 1)})`;
    $('hint').style.visibility = p > .03 ? 'hidden' : 'visible';
  }
  const ask = () => { if (!busy) { busy = true; requestAnimationFrame(draw); } };
  // Сначала каждый восьмой кадр, потом остальные: прокрутка работает сразу
  const order = [];
  for (const s of [8, 4, 2, 1]) for (let i = 0; i < N; i += s) if (!order.includes(i)) order.push(i);
  const next = () => {
    const i = order.shift();
    if (i === undefined) return;
    const x = im[i] = new Image();
    x.onload = () => { ask(); next(); };
    let tries = 0;
    x.onerror = () => { if (tries++ < 2) setTimeout(() => { x.src = src; }, 600 * tries); else next(); };
    const src = `frames/${String(i + 1).padStart(3, '0')}.webp`;
    x.src = src;
  };
  for (let i = 0; i < 6; i++) next();
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);

  // Немые отрывки играют, только пока видны
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .25 });
  document.querySelectorAll('.loop').forEach(v => calm ? (v.controls = true, v.preload = 'metadata') : seen.observe(v));
}
