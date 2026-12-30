(() => {
  const d = document, CK = window.CK || {};
  d.documentElement.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const money = n => '$' + Math.round(n).toLocaleString('en-US');

  // nav border + mobile sticky CTA
  const nav = $('.nav'), mcta = $('.mcta'), hero = $('.hero, .page-top');
  const onScroll = () => {
    const y = scrollY;
    nav && nav.classList.toggle('is-scrolled', y > 8);
    if (mcta) mcta.classList.toggle('is-on', y > (hero ? hero.offsetHeight * .7 : 400));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // reveal on scroll
  const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  // phone conversation: plays, holds, replays
  const thread = $('.thread');
  if (thread) {
    const items = $$(':scope > *', thread);
    const typing = $('.typing', thread);
    const play = () => {
      items.forEach(i => { i.classList.remove('on'); i.hidden = false; });
      if (reduce) { items.forEach(i => i.classList.add('on')); if (typing) typing.hidden = true; return; }
      let t = 400;
      items.forEach(el => {
        const wait = +el.dataset.wait || 900;
        t += wait;
        setTimeout(() => {
          el.classList.add('on');
          if (el.classList.contains('typing')) setTimeout(() => { el.hidden = true; }, 1100);
        }, t);
      });
      setTimeout(play, t + 5200);
    };
    const pio = 'IntersectionObserver' in window ? new IntersectionObserver(es => {
      if (es[0].isIntersecting) { play(); pio.disconnect(); }
    }) : null;
    pio ? pio.observe(thread) : play();
  }

  // missed-revenue calculator
  const calc = $('#calc');
  if (calc) {
    const f = { calls: $('#c-calls'), value: $('#c-value'), close: $('#c-close') };
    const out = { lost: $('#o-lost'), year: $('#o-year'), back: $('#o-back'), even: $('#o-even') };
    const paint = el => el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min) * 100) + '%');
    const run = () => {
      const calls = +f.calls.value, value = +f.value.value, close = +f.close.value / 100;
      $('#v-calls').textContent = calls;
      $('#v-value').textContent = money(value);
      $('#v-close').textContent = Math.round(close * 100) + '%';
      const month = calls * 4.33 * value * close;
      out.lost.textContent = money(month);
      out.year.textContent = money(month * 12);
      out.back.textContent = money(month * .25);
      const plan = (CK.plans || []).find(p => p.featured) || { price: 597 };
      out.even.textContent = Math.max(1, Math.ceil(plan.price / Math.max(value, 1))) + (Math.ceil(plan.price / value) === 1 ? ' job' : ' jobs');
      Object.values(f).forEach(paint);
    };
    Object.values(f).forEach(el => el.addEventListener('input', run)); run();
  }

  // lead form → webhook (Formspree / GHL / Zapier), email fallback
  $$('form[data-lead]').forEach(form => {
    const params = new URLSearchParams(location.search);
    const plan = params.get('plan'); const sel = $('select[name=plan]', form);
    if (plan && sel) sel.value = plan;
    const niche = params.get('trade'); const tr = $('select[name=trade]', form);
    if (niche && tr) tr.value = niche;
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = $('button[type=submit]', form); const data = Object.fromEntries(new FormData(form));
      data.page = location.pathname; data.ts = new Date().toISOString();
      btn.disabled = true; btn.firstChild.textContent = 'Sending… ';
      const pay = CK.stripe && CK.stripe[data.plan || 'growth'] || (CK.stripe && CK.stripe.growth);
      const toCheckout = () => { const u = new URL(pay); if (data.email) u.searchParams.set('prefilled_email', data.email); u.searchParams.set('client_reference_id', (data.business || '').replace(/[^\w-]/g, '_').slice(0, 200)); location.href = u.toString(); };
      if (pay && !CK.formEndpoint) { form.classList.add('is-sent'); return toCheckout(); }
      try {
        if (!CK.formEndpoint) throw new Error('no endpoint');
        const r = await fetch(CK.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error(r.status);
        form.classList.add('is-sent');
        if (pay) setTimeout(toCheckout, 600); else if (CK.bookingUrl) setTimeout(() => location.href = CK.bookingUrl, 1400);
      } catch {
        const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n');
        location.href = `mailto:${CK.email}?subject=${encodeURIComponent('New signup: ' + (data.business || ''))}&body=${encodeURIComponent(body)}`;
        form.classList.add('is-sent');
      }
    });
  });

  // year
  $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
