// Painéis ao vivo: a bagunça repete até alguém apertar o botão; a versão organizada chega a um fim.
document.querySelectorAll('.jn').forEach(raiz => {
  const um = s => raiz.querySelector(s), q = s => [...raiz.querySelectorAll(s)], tipo = raiz.dataset.cena;
  const viva = window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const log = um('.jn-log'), tela = um('.jn-t'), botao = um('button'), SAI = 'power3.out', CAI = 'power2.in';
  let tl, visivel = false;
  const linha = ([t, c = '']) => { const li = document.createElement('li'); li.textContent = t; li.className = c; log.append(li); while (log.children.length > 4) log.firstChild.remove(); if (viva) digita(li); };
  const liga = (cs, n) => cs.forEach((c, i) => c.classList.toggle('on', i < n));
  const treme = (t, a, em) => t.fromTo(a, { x: 0 }, { x: 5, duration: .04, yoyo: true, repeat: 5, immediateRender: false }, em);
  const pop = (t, a, em, g = 0) => t.fromTo(a, { scale: 1.25, transformOrigin: '0% 60%' }, { scale: 1, duration: .28, ease: 'back.out(2.5)', stagger: g, immediateRender: false }, em);
  const n = um('.jn-n b'), leg = um('.jn-n span'), legA = leg?.textContent, numA = n?.textContent;
  const conta = (t, de, ate, em, d) => { const o = { v: de }; t.to(o, { v: ate, duration: d, ease: 'none', onUpdate: () => { n.textContent = Math.round(o.v); } }, em); };

  // fixo(ok): como cada painel fica parado; a(t): bagunça; b(t): organizado
  const V = {
    erp: () => { const F = q('.jn-fi>div').map(d => ({ d, cs: [...d.querySelectorAll('i')], e: d.querySelector('em') })), INI = [9, 12, 7, 10], poe = (f, v) => { liga(f.cs, v); f.e.textContent = v; f.d.classList.toggle('cheia', v > 11); };
      return { fixo: ok => F.forEach((f, i) => poe(f, ok ? [2, 1, 2, 1][i] : INI[i])),
        a: t => { F.forEach((f, i) => { for (let k = 0; k < 9; k++) t.add(() => poe(f, Math.min(14, [4, 6, 3, 5][i] + k + (k > 4 ? 1 : 0))), .1 + k * .42 + i * .1); treme(t, f.d, 3.6 + i * .12); }); t.to({}, { duration: .9 }, 4.2); },
        b: t => F.forEach((f, i) => { const de = +f.e.textContent; for (let k = 1; k <= 8; k++) t.add(() => poe(f, Math.max([2, 1, 2, 1][i], Math.round(de - (de - 1) * k / 8))), .05 + k * .07 + i * .05); }) }; },
    suporte: () => ({ fixo: ok => { n.textContent = ok ? '1x' : numA; leg.textContent = ok ? 'e não voltou' : legA; },
      a: t => { n.textContent = '0x'; t.fromTo(um('.jn-ecg .a'), { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 3.6, ease: 'none' }, 0); [.75, 1.5, 2.25, 3].forEach((em, i) => { t.add(() => { n.textContent = i + 1 + 'x'; }, em); pop(t, n, em); treme(t, um('.jn-ecg'), em); }); t.to({}, { duration: .8 }, 3.8); },
      b: t => { t.fromTo(um('.jn-ecg .b'), { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.out' }, 0); pop(t, n, .3); } }),
    integracao: () => { const b = q('.jn-tr b'); return { fixo: ok => { b.forEach((x, i) => { x.textContent = !ok && i === 2 ? '100' : '10'; }); },
      a: t => { t.set(b, { opacity: 0 }, 0); b.forEach((x, i) => { const em = .15 + [0, .95, 2.75][i]; t.set(x, { opacity: 1 }, em); pop(t, x, em); }); t.add(() => { b[2].textContent = '1'; }, 2.9).add(() => { b[2].textContent = '10'; }, 3.05).add(() => { b[2].textContent = '100'; }, 3.2); treme(t, um('.jn-tr'), 3.25); t.to(b, { opacity: .25, duration: .07, yoyo: true, repeat: 7 }, 3.6).to({}, { duration: .6 }, 4.3); },
      b: t => { t.set(b, { opacity: 1 }, 0); pop(t, b, .02, .07); } }; },
    estoque: () => { const b = q('.jn-tr b'), INI = ['10', '10', '7'], poe = ok => b.forEach((x, i) => { x.textContent = ok ? '7' : INI[i]; }); return { fixo: poe,
      a: t => { t.add(() => poe(false), 0); [0, 1].forEach(i => t.fromTo(b[i], { opacity: 0 }, { opacity: 1, duration: .2 }, .1 + i * .15)); ['10', '9', '8', '7'].forEach((v, k) => { t.add(() => { b[2].textContent = v; }, .2 + k * .55); pop(t, b[2], .2 + k * .55); }); treme(t, um('.jn-tr'), 2); t.to(b[2], { opacity: .25, duration: .07, yoyo: true, repeat: 7 }, 2.3); t.add(() => { b[2].textContent = '10'; }, 3.1); pop(t, b[2], 3.1); t.add(() => { b[2].textContent = '7'; }, 3.8); treme(t, um('.jn-tr'), 3.8); t.to({}, { duration: .5 }, 4.1); },
      b: t => { t.set(b, { opacity: 1 }, 0); pop(t, b, .02, .07); } }; },
    lentidao: () => { const E = q('.jn-te em'), I = q('.jn-te i'), W = { a: [1, 1, 36, 2], b: [1, 1, 1, 1] }, T = 40, poe = ok => { const l = ok ? 'b' : 'a'; E.forEach(e => { e.textContent = e.dataset[l]; }); I.forEach((x, i) => { x.style.width = Math.max(3, W[l][i] / T * 100) + '%'; }); n.textContent = ok ? '4s' : numA; }, corre = (t, l, em, d) => { let s = 0; const o = { v: 0 }, tot = W[l].reduce((x, y) => x + y, 0); t.add(() => { n.textContent = '0s'; }, em); t.to(o, { v: tot, duration: d, ease: 'none', onUpdate: () => { n.textContent = Math.round(o.v) + 's'; } }, em); I.forEach((x, i) => { t.fromTo(x, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: W[l][i] / tot * d, ease: 'none' }, em + s / tot * d); s += W[l][i]; }); }; return { fixo: poe,
      a: t => { t.set(I, { scaleX: 0, transformOrigin: '0% 50%' }, 0); corre(t, 'a', .1, 3.4); treme(t, um('.jn-te'), 2.2); treme(t, um('.jn-te'), 3); pop(t, n, 3.55); t.to({}, { duration: .7 }, 3.8); },
      b: t => { corre(t, 'b', .05, .45); pop(t, n, .55); } }; },
    time: () => { const bl = um('.jn-bl'), vai = (t, c, em) => t.to(bl, { xPercent: c * 100, duration: .32, ease: 'power3.inOut' }, em); return { fixo: ok => { n.textContent = ok ? '1' : numA; leg.textContent = ok ? 'registro para todo mundo' : legA; },
      a: t => { n.textContent = '0'; t.set(bl, { xPercent: 0 }, 0); [1, 2, 0, 1, 2, 0].forEach((c, i) => { const em = .55 + i * .72; vai(t, c, em); t.add(() => { n.textContent = i + 1; }, em + .3); pop(t, n, em + .3); }); t.to({}, { duration: .7 }, 4.8); },
      b: t => { t.fromTo(um('.jn-ev'), { scaleX: .33, opacity: 0, transformOrigin: '50% 50%' }, { scaleX: 1, opacity: 1, duration: .34, ease: 'back.out(1.6)' }, .04); pop(t, n, .2); } }; },
    sistemas: () => { const li = q('.jn-ar li'); return { fixo: ok => { n.textContent = ok ? '1' : numA; leg.textContent = ok ? 'lugar para olhar' : legA; },
      a: t => { n.textContent = '0'; t.set(li, { opacity: 0 }, 0); li.forEach((x, i) => { const em = .1 + i * .55; t.fromTo(x, { y: -18, opacity: 0 }, { y: 0, opacity: 1, duration: .2, ease: CAI, immediateRender: false }, em).add(() => { n.textContent = i + 1; }, em); pop(t, n, em); }); treme(t, um('.jn-ar'), 3.4); t.to({}, { duration: 1 }, 3.8); },
      b: t => { t.fromTo(um('.jn-um'), { scale: .8, opacity: 0 }, { scale: 1, opacity: 1, duration: .34, ease: 'back.out(2)' }, .06); pop(t, n, .1); } }; },
    sites: () => LINHAS(), consultoria: () => LINHAS(),
    software: () => { const d = q('.jn-ba>div'), so = k => d.forEach((x, i) => x.classList.toggle('sel', i === k)); return { fixo: ok => so(ok ? 2 : 0),
      a: t => { [0, 1, 0, 1].forEach((k, i) => { t.add(() => so(k), i * 1.05); treme(t, d[k], i * 1.05 + .55); }); t.to({}, { duration: .4 }, 4.1); },
      b: t => { so(2); t.fromTo(d[2].querySelectorAll('i'), { opacity: 0, scale: .4 }, { opacity: 1, scale: 1, duration: .2, ease: 'back.out(2)', stagger: .035 }, .03); } }; },
    rpa: () => { const cs = q('.jn-gr i'), cf = um('.jn-cf b'), cl = um('.jn-cf span'); return { fixo: ok => { liga(cs, ok ? 0 : 31); n.textContent = ok ? '0' : numA; cf.textContent = ok ? '2' : '3'; cl.textContent = ok ? 'para o time conferir' : 'com erro'; },
      a: t => { cf.textContent = '0'; cl.textContent = 'com erro'; for (let k = 0; k <= 16; k++) t.add(() => { const v = 24 + k - (k % 5 === 4 ? 1 : 0); liga(cs, v); n.textContent = v; if (k % 5 === 4) cf.textContent = (k + 1) / 5; }, .1 + k * .24); [1.1, 2.3, 3.5].forEach(em => treme(t, um('.jn-gr'), em)); t.to({}, { duration: .6 }, 4.2); },
      b: t => { cl.textContent = 'para o time conferir'; cf.textContent = '0'; const de = +n.textContent; for (let k = 0; k <= de; k++) t.add(() => { liga(cs, de - k); n.textContent = de - k; }, .06 + k * .032); t.add(() => { cf.textContent = '2'; }, 1.3); pop(t, cf, 1.3); } }; }
  };
  function LINHAS() { const d = q('.jn-li dd'), poe = ok => d.forEach(x => { x.textContent = x.dataset[ok ? 'b' : 'a']; }); return { fixo: poe,
    a: t => { d.forEach((x, i) => { t.set(x, { opacity: 0 }, 0).fromTo(x, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: .2, ease: SAI, immediateRender: false }, .2 + i * .6).to(x, { opacity: .3, duration: .06, yoyo: true, repeat: 5 }, .5 + i * .6); }); t.to({}, { duration: 1 }, 3.4); },
    b: t => { t.set(d, { opacity: 1 }, 0).fromTo(d, { x: -22, opacity: 0 }, { x: 0, opacity: 1, duration: .26, ease: SAI, stagger: .09 }, .03); const k = q('.jn-tl i'); if (k.length) t.fromTo(k, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: .8, ease: 'power2.inOut' }, .3); } }; }

  const viz = V[tipo](), alvos = '.jn-n b,.jn-te,.jn-te i,.jn-ecg,.jn-ecg path,.jn-fi>div,.jn-tr,.jn-tr b,.jn-bl,.jn-ev,.jn-ar,.jn-ar li,.jn-um,.jn-li dd,.jn-tl i,.jn-ba>div,.jn-ba i,.jn-gr,.jn-cf b';
  const roda = ok => {
    const L = JSON.parse(log.dataset[ok ? 'b' : 'a']); tl?.kill(); log.textContent = '';
    if (viva) gsap.set(q(alvos), { clearProps: 'transform,opacity,visibility,strokeDashoffset' }); 
    if (!viva) { viz.fixo(ok); L.forEach(linha); return; }
    if (!(ok && (tipo === 'erp' || tipo === 'rpa'))) viz.fixo(ok);
    tl = gsap.timeline({ repeat: ok ? 0 : -1, paused: !visivel }); viz[ok ? 'b' : 'a'](tl);
    L.forEach((l, i) => tl.add(() => linha(l), ok ? .1 + i * .2 : .12 + i * 1.02));
    if (ok) gsap.fromTo(tela, { scale: 1.012 }, { scale: 1, duration: .3, ease: SAI });
  };
  botao.addEventListener('click', () => { const ok = raiz.dataset.ok !== '1', l = ok ? 'b' : 'a'; raiz.dataset.ok = ok ? '1' : '0'; botao.setAttribute('aria-pressed', ok); if (viva) { impacto(tela, botao); carimba(um('.jn-b span')); } [botao, um('.jn-b span'), um('.jn-f')].forEach(e => { e.textContent = e.dataset[l]; }); roda(ok); });
  viz.fixo(false); JSON.parse(log.dataset.a).forEach(linha);
  if (viva) new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (!tl) { if (visivel) { gsap.fromTo(tela, { scale: .94, y: 26, opacity: .2 }, { scale: 1, y: 0, opacity: 1, duration: .5, ease: 'back.out(1.5)', clearProps: 'transform,opacity' }); roda(false); } } else visivel ? tl.resume() : tl.pause(); }, { threshold: .25 }).observe(raiz);
});
