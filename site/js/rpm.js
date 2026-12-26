// Medidor de ritmo: sem a metodologia trava em 20%; com ela, passa do limite e chega a 110%.
{
  const raiz = document.querySelector('.rpm');
  if (raiz) {
    const q = s => [...raiz.querySelectorAll(s)], um = s => raiz.querySelector(s);
    const viva = window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const segs = q('.rp-s'), agulha = um('.rp-a'), num = um('.rp-n'), log = um('.rp-log'), pdv = q('.rp-pdv i'), botao = um('button'), estado = um('.rp-b span'), resumo = um('.rp-r'), titulo = um('h2'), tela = um('.rp-fx');
    const m = { v: .2, forca: 0, raio: 0, treme: 0 };
    const mede = () => { const v = Math.max(0, Math.min(1.1, m.v)); segs.forEach((s, i) => { s.style.opacity = i * .02 <= v + .001 ? 1 : 0; }); agulha.setAttribute('transform', `rotate(${-135 + 270 * v / 1.1} 300 300)`); num.textContent = (m.treme ? 110 : Math.round(v * 100)) + '%'; raiz.classList.toggle('quente', v > 1.004); };
    const acende = n => pdv.forEach((c, i) => c.classList.toggle('on', i < n));
    const linha = (t, c = '') => { const li = document.createElement('li'); li.textContent = t; li.className = c; log.append(li); while (log.children.length > 6) log.firstChild.remove(); if (viva) digita(li); };
    const RUIM = [['técnico 03 copiando no PDV 07'], ['PDV 07 travou. começa de novo', 'e'], ['técnico 08 no PDV 12'], ['ritmo caiu', 'e'], ['técnico 01 no PDV 15'], ['PDV 15 travou. começa de novo', 'e'], ['ainda falta PDV', 'e']];
    const BOM = [['metodologia SolutionPath aplicada'], ['causa: era tudo à mão'], ['software de atualização implantado'], ['atualizando todos os PDVs'], ['todos em menos de 30 min', 'o'], ['nenhum técnico no PDV', 'o']];

    const solta = window.chamados ? chamados(raiz, tela, m) : () => {};

    let tl, visivel = false;
    // acima de 100%: raios saem do arco e o medidor treme até alguém tirar a metodologia
    const ceu = um('.rp-raio'), medidor = um('.rp-g svg'); let passou = 0;
    const raio = (c, x, y, a, n, l) => { c.lineWidth = l; c.beginPath(); c.moveTo(x, y); const galhos = []; for (let i = 0; i < n; i++) { const g = a + (Math.random() - .5) * 1.5, p = 9 + Math.random() * 15; x += Math.cos(g) * p; y += Math.sin(g) * p; c.lineTo(x, y); if (l > 1.5 && Math.random() < .24) galhos.push([x, y, a + (Math.random() < .5 ? -.8 : .8)]); } c.stroke(); galhos.forEach(([gx, gy, ga]) => raio(c, gx, gy, ga, 4, l * .5)); };
    const limpaCeu = () => { ceu.getContext('2d').clearRect(0, 0, ceu.width, ceu.height); medidor.style.transform = ''; };
    const tempestade = (t, dt) => {
      if (!visivel || !m.treme) return;
      const r = () => (Math.random() - .5) * 2 * m.treme; medidor.style.transform = `translate(${r()}px,${r()}px) rotate(${r() * .11}deg)`;
      passou += dt; if (passou < 75) return; passou = 0;
      const d = Math.min(devicePixelRatio || 1, 2), L = ceu.clientWidth, A = ceu.clientHeight, c = ceu.getContext('2d'); if (ceu.width !== Math.round(L * d)) { ceu.width = L * d; ceu.height = A * d; }
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, L, A); const k = medidor.clientWidth / 600, cx = ceu.clientWidth / 2, cy = (ceu.clientHeight - medidor.clientHeight) / 2 + 300 * k;
      c.lineJoin = 'round'; c.shadowColor = '#ff3b30'; c.shadowBlur = 14;
      for (let i = 0; i < 6; i++) if (Math.random() < m.raio) { const a = (-225 + Math.random() * 270) * Math.PI / 180, x = cx + Math.cos(a) * 282 * k, y = cy + Math.sin(a) * 282 * k; c.strokeStyle = Math.random() < .5 ? '#fff' : '#ff8a7a'; raio(c, x, y, a, 7 + Math.random() * 6 | 0, 3.2); }
    };
    if (viva) gsap.ticker.add(tempestade);
    const zera = () => { tl?.kill(); gsap.killTweensOf(m); gsap.set([um('.rp-g'), um('.rp-t'), titulo, um('.rp-clarao'), num], { clearProps: 'transform,opacity' }); m.forca = m.raio = m.treme = 0; limpaCeu(); log.textContent = ''; };
    const trava = () => {
      zera(); m.v = .04; mede(); acende(3); tl = gsap.timeline({ repeat: -1, onUpdate: mede });
      RUIM.forEach(([t, c], i) => { const em = i * .95; tl.add(() => linha(t, c), em + .02);
        if (c) tl.to(m, { v: .05, duration: .28, ease: 'power3.in' }, em).add(() => acende(3 + (i >> 1)), em + .1).to(um('.rp-g'), { x: 5, duration: .04, yoyo: true, repeat: 5 }, em + .2);
        else tl.to(m, { v: .2, duration: .5, ease: 'power3.out' }, em).add(() => acende(8), em + .3).to(m, { v: .185, duration: .05, yoyo: true, repeat: 7 }, em + .5); });
      tl.to({}, { duration: .5 }, RUIM.length * .95);
    };
    const acelera = () => {
      const de = m.v; zera(); m.v = de; acende(0); mede(); tl = gsap.timeline({ onUpdate: mede });
      BOM.forEach(([t, c], i) => tl.add(() => linha(t, c), [.02, .2, .4, .62, 1.5, 1.72][i]));
      tl.to(m, { forca: 1, duration: .3, ease: 'power2.in' }, 0).to(m, { v: 0, duration: .16 }, 0).to(m, { v: 1.1, duration: 1.15, ease: 'power3.in' }, .2)
        .to([um('.rp-g'), titulo], { x: 5, y: -3, duration: .035, yoyo: true, repeat: 33 }, .15);
      pdv.forEach((c, i) => tl.add(() => c.classList.add('on'), .62 + i * .02));
      // bate no limite, estoura e assenta
      tl.fromTo(um('.rp-clarao'), { opacity: 0 }, { opacity: .4, duration: .05 }, 1.35).to(um('.rp-clarao'), { opacity: 0, duration: .35, ease: 'power2.out' }, 1.4)
        .to(num, { scale: 1.2, svgOrigin: '300 300', duration: .1, ease: 'power3.out' }, 1.35).to(num, { scale: 1, svgOrigin: '300 300', duration: .4, ease: 'back.out(2)' }, 1.45)
        .set(m, { raio: .85, treme: 8 }, 1.33).to(m, { raio: .16, treme: 2.2, duration: 2.2, ease: 'power1.in' }, 2.4).to(m, { v: 1.075, duration: .07, yoyo: true, repeat: -1, ease: 'sine.inOut' }, 1.4).to(m, { forca: .06, duration: 1.3, ease: 'power2.out' }, 1.7);
    };
    const textos = ok => { botao.setAttribute('aria-pressed', ok); botao.textContent = ok ? 'Tirar a metodologia' : 'Aplicar a metodologia'; estado.textContent = ok ? 'acelerado' : 'travado';
      titulo.innerHTML = ok ? 'Com método, vai a <em>110%.</em>' : 'Sem método, trava em <em>20%.</em>'; resumo.textContent = ok ? 'Com a metodologia SolutionPath: todos os PDVs em menos de 30 minutos, sem nenhum técnico.' : 'Sem a metodologia SolutionPath: dez técnicos, quase uma semana, tudo à mão.'; };
    const parado = ok => { m.v = ok ? 1.1 : .2; mede(); acende(ok ? 40 : 8); log.textContent = ''; (ok ? BOM : RUIM.slice(0, 6)).forEach(l => linha(...l)); };
    botao.addEventListener('click', () => { const ok = raiz.dataset.ok !== '1'; raiz.dataset.ok = ok ? '1' : '0'; textos(ok); if (viva) { impacto(um('.rp-t'), botao); carimba(estado); } if (viva) { ok ? acelera() : trava(); if (!visivel) tl.pause(); } else parado(ok); });
    parado(false);
    if (viva) { new IntersectionObserver(([e]) => { visivel = e.isIntersecting; solta(visivel); if (!tl) { if (visivel) trava(); } else visivel ? tl.resume() : tl.pause(); }, { threshold: .2 }).observe(raiz); }
  }
}
