// Movimento da home. Sem este arquivo a página continua completa e legível.
{
  const ZAP = '5519988330968';
  const raiz = document.documentElement;
  const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  // ---------- menu do celular ----------
  const menu = $('.topo .menu');
  if (menu) {
    menu.addEventListener('click', e => { if (e.target.closest('a')) menu.open = false; });
    document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });
  }

  // ---------- conversa no WhatsApp ----------
  const campo = $('#problema'), envio = $('#enviar');
  const montar = () => {
    const t = campo.value.trim();
    envio.href = `https://wa.me/${ZAP}?text=${encodeURIComponent(t ? `Olá! Preciso fazer funcionar: ${t}` : 'Olá! Quero conversar sobre um projeto.')}`;
  };
  if (campo) { try { campo.value = sessionStorage.getItem('problema') || ''; } catch {}
  campo.addEventListener('input', () => { montar(); try { sessionStorage.setItem('problema', campo.value); } catch {} });
  montar(); }

  // ---------- o chamado passa pelo time ----------
  const papeis = $$('.papel'), bilhete = $('#bilhete');
  if (!calmo && bilhete) {
    const x = [150, 410, 670, 930];
    const marcar = i => papeis.forEach((p, k) => p.classList.toggle('ativo', k === i));
    const tl = gsap.timeline({ paused: true, repeat: -1, defaults: { ease: 'power3.inOut', duration: .9 } });
    tl.call(marcar, [0]).to({}, { duration: 1 });
    [1, 2, 3].forEach(i => {
      tl.to(bilhete, { x: x[i] - x[0] }, '>').to(bilhete, { y: -34, duration: .45, ease: 'power2.out', yoyo: true, repeat: 1 }, '<')
        .call(marcar, [i], '<.55').to({}, { duration: 1 });
    });
    tl.to(bilhete, { opacity: 0, duration: .25, ease: 'power2.out' }).set(bilhete, { x: 0 }).to(bilhete, { opacity: 1, duration: .3, ease: 'power2.out' });
    ScrollTrigger.create({ trigger: '.time', start: 'top 75%', end: 'bottom 10%', onToggle: s => s.isActive ? tl.play() : tl.pause() });
  }

  // ---------- demonstrações dos serviços ----------
  if (!calmo) {
    // consultoria: os dois ciclos andam juntos e o Hub decide sempre na mesma data
    if ($('#consultoria')) {
      const PASSO = 2.1, C = [295, 275];
      const aneis = [
        { pino: $('.pino.p1'), raio: 215, de: -90, larg: [130, 160, 160, 138] },
        { pino: $('.pino.p2'), raio: 142, de: -45, larg: [156, 160, 164, 200] },
      ];
      const ciclo = gsap.timeline({ paused: true, repeat: -1 });
      aneis.forEach(({ pino, raio, de, larg }) => {
        const caixa = $('rect', pino), nomes = $$('text', pino), pos = { a: de };
        const andar = () => { const r = pos.a * Math.PI / 180; pino.setAttribute('transform', `translate(${C[0] + raio * Math.cos(r)} ${C[1] + raio * Math.sin(r)})`); };
        for (let i = 0; i < 4; i++) {
          const n = (i + 1) % 4, t = i * PASSO + 1.05;
          ciclo.to(nomes[i], { opacity: 0, duration: .12, ease: 'power2.out' }, t)
            .to(caixa, { attr: { x: -21, width: 42 }, duration: .28, ease: 'power3.out' }, t + .04)
            .to(pos, { a: de + (i + 1) * 90, duration: .72, ease: 'power3.inOut', onUpdate: andar }, t + .1)
            .to(caixa, { attr: { x: -larg[n] / 2, width: larg[n] }, duration: .34, ease: 'power3.out' }, t + .7)
            .to(nomes[n], { opacity: 1, duration: .2, ease: 'power2.out' }, t + .8);
        }
      });
      const datas = $$('.datas circle'), fim = 4 * PASSO;
      datas.forEach((d, i) => ciclo.to(d, { attr: { 'fill-opacity': 1 }, duration: .2, ease: 'power2.out' }, i * PASSO + 1.75));
      // quarta data: o Hub acende e avisa os dois ciclos ao mesmo tempo
      const [s1, s2] = $$('.sinal'), h = fim - .1;
      ciclo.to('.hubluz', { opacity: 1, duration: .16, ease: 'power2.out' }, h).to('.hubtxt, .datas', { fill: '#0a1b45', stroke: 'none', duration: .16 }, h)
        .set([s1, s2], { opacity: 1 }, h + .1)
        .to(s1, { attr: { cy: 434 }, duration: .6, ease: 'power2.inOut' }, h + .1).to(s2, { attr: { cy: 365 }, duration: .6, ease: 'power2.inOut' }, h + .1)
        .to([s1, s2], { opacity: 0, duration: .18, ease: 'power2.out' }, h + .66)
        .set('.onda', { opacity: .9 }, h + .66).fromTo('.onda', { attr: { r: 70 } }, { attr: { r: 108 }, duration: .7, ease: 'power3.out' }, h + .66).to('.onda', { opacity: 0, duration: .6, ease: 'power1.out' }, h + .74)
        .to('.hubluz', { opacity: 0, duration: .4, ease: 'power2.out' }, h + .8).to('.hubtxt, .datas', { fill: '#fff', duration: .4 }, h + .8)
        .to(datas, { attr: { 'fill-opacity': 0 }, duration: .3 }, h + .95).to({}, { duration: .05 });

      // entrada: a Evidência primeiro, depois os ciclos se formam em volta dela
      const entrada = gsap.timeline({ paused: true, onComplete: () => visivel && ciclo.play() });
      $$('.anel').forEach(a => { const l = a.getTotalLength(); entrada.fromTo(a, { strokeDasharray: l, strokeDashoffset: l }, { strokeDashoffset: 0, duration: 1, ease: 'power3.inOut' }, .3); });
      entrada.fromTo('.nucleo', { scale: .94, opacity: 0, svgOrigin: '295 275' }, { scale: 1, opacity: 1, duration: .45, ease: 'power3.out' }, 0)
        .fromTo('.estacoes', { opacity: 0 }, { opacity: 1, duration: .3 }, 1.05)
        .fromTo('.pino', { opacity: 0 }, { opacity: 1, duration: .3 }, 1.15)
        .fromTo('.fios', { opacity: 0 }, { opacity: 1, duration: .3 }, 1.35).fromTo('.hub', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .4, ease: 'power3.out' }, 1.25);
      let visivel = false;
      entrada.progress(.0001).pause();
      ScrollTrigger.create({ trigger: '#consultoria', start: 'top 55%', end: 'bottom top', onToggle: s => { visivel = s.isActive; if (!visivel) { ciclo.pause(); entrada.pause(); } else if (entrada.progress() < 1) entrada.play(); else ciclo.play(); } });
      window.__metodo = { entrada, ciclo };
    }
  }

  // sites: a lupa da busca passeia pelo site e mostra o que o Google lê
  if ($('.vitrine')) {
    const v = $('.vitrine'), furo = $('.furo'), lupa = $('.lupa'), botoes = $$('[data-l]'), R = 106;
    const pontos = [[146, 226], [284, 142], [492, 272], [310, 436]], l = { x: 150, y: 226, e: 1 };
    const por = () => { furo.setAttribute('cx', l.x); furo.setAttribute('cy', l.y); furo.setAttribute('r', R * l.e); lupa.setAttribute('transform', `translate(${l.x} ${l.y}) scale(${l.e})`); };
    const marcar = i => botoes.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    const perto = () => { let m = 0; pontos.forEach((p, i) => { if (Math.hypot(p[0] - l.x, p[1] - l.y) < Math.hypot(pontos[m][0] - l.x, pontos[m][1] - l.y)) m = i; }); marcar(m); };
    let solto = false, passeio;
    const levar = (x, y, d = .7) => gsap.to(l, { x, y, e: 1, duration: calmo ? 0 : d, ease: d > .5 ? 'power3.inOut' : 'power3.out', overwrite: true, onUpdate: por, onComplete: por });
    const parar = () => { solto = true; passeio?.kill(); };
    botoes.forEach((b, i) => b.addEventListener('click', () => { parar(); marcar(i); levar(...pontos[i], .55); }));
    const seguir = ev => { const r = v.getBoundingClientRect(), k = Math.min(r.width / 640, r.height / 520), x0 = r.x + (r.width - 640 * k) / 2, y0 = r.y + (r.height - 520 * k) / 2;
      parar(); levar(Math.max(20, Math.min(620, (ev.clientX - x0) / k)), Math.max(80, Math.min(436, (ev.clientY - y0) / k)), .3); perto(); };
    v.addEventListener('pointermove', ev => { if (ev.pointerType === 'mouse' || ev.buttons) seguir(ev); });
    v.addEventListener('pointerdown', seguir);
    if (!calmo) {
      Object.assign(l, { x: 597, y: 26, e: .001 }); por(); gsap.set('.busca', { clipPath: 'inset(0 100% 0 0)' });
      gsap.set(lupa, { opacity: 0 });
      const vapor = gsap.timeline({ paused: true, repeat: -1 });
      $$('.vapor path').forEach((p, i) => vapor.fromTo(p, { y: 10, opacity: 0 }, { y: -4, opacity: .95, duration: 1.1, ease: 'sine.out' }, i * .35).to(p, { y: -18, opacity: 0, duration: 1.1, ease: 'sine.in' }, i * .35 + 1.1));
      const abrir = gsap.timeline({ paused: true });
      abrir.to('.busca', { clipPath: 'inset(0 0% 0 0)', duration: .9, ease: 'steps(14)' }, .2)
        .to('.icone', { scale: 1.5, transformOrigin: '50% 50%', duration: .16, ease: 'power2.out' }, 1.15).to('.icone', { scale: 1, duration: .2, ease: 'power2.out' })
        .add(() => { gsap.set(lupa, { opacity: 1 }); if (!solto) levar(...pontos[0], 1); }, 1.35)
        .add(() => { if (solto) return; let i = 0; passeio = gsap.timeline({ repeat: -1 }); passeio.add(() => { i = (i + 1) % 4; marcar(i); levar(...pontos[i], .95); }, 2.6).to({}, { duration: .01 }); }, 2.4);
      ScrollTrigger.create({ trigger: '#sites', start: 'top 55%', end: 'bottom top', onToggle: s => { if (s.isActive) { abrir.play(); vapor.play(); passeio?.play(); } else { vapor.pause(); passeio?.pause(); } } });
    }
  }

  const emCena = (id, entrar, sair) => ScrollTrigger.create({ trigger: id, start: 'top 55%', end: 'bottom top', onToggle: s => s.isActive ? entrar() : sair() });

  // sistemas: quem manda, a planilha ou o sistema
  if ($('.reino')) {
    const bs = $$('[data-r]'), rei = $('.lugar-rei'), moca = $('.lugar-moca'), d = calmo ? 0 : 1;
    const R = [{ x: 400, y: 288, s: .98 }, { x: 584, y: 482, s: .2 }], M = [{ x: 118, y: 512, s: .7 }, { x: 98, y: 510, s: 1.16 }], r = { ...R[1] }, m = { ...M[1] };
    const por = () => { rei.setAttribute('transform', `translate(${r.x} ${r.y}) scale(${r.s})`); moca.setAttribute('transform', `translate(${m.x} ${m.y}) scale(${m.s})`); };
    const some = (q, o, t = .3, at = 0) => gsap.to(q, { opacity: o, duration: t * d, delay: at * d, ease: 'power2.out', overwrite: true });
    let quem = 1, roteiro;
    const mandar = (q, t = 1) => {
      bs.forEach((b, i) => b.setAttribute('aria-pressed', i === q)); if (q === quem) return; quem = q;
      const op = { duration: .95 * d * t, ease: 'power3.inOut', onUpdate: por, onComplete: por, overwrite: true };
      gsap.to(r, { ...R[q], ...op }); gsap.to(m, { ...M[q], ...op, delay: .08 * d * t });
      some('.sofre', q ? 0 : 1, .2 * t, .3 * t); some('.sorri', q ? 1 : 0, .2 * t, .3 * t); some('.trono', q ? 0 : 1, .5 * t); some('.papeis', q ? 0 : 1, .3 * t); some('.ordem', q ? 0 : 1, .25 * t, q ? 0 : .8 * t);
      gsap.to('.sistema', { opacity: q, scale: q ? 1 : .94, svgOrigin: '408 240', duration: (q ? .6 : .3) * d * t, delay: q ? .45 * d * t : 0, ease: 'power3.out', overwrite: true });
      if (q && d) {
        gsap.timeline().to('.coroa', { rotation: -34, x: -70, y: -40, transformOrigin: '50% 100%', duration: .35, ease: 'power2.out' }).to('.coroa', { rotation: 0, x: 0, y: 0, duration: .5, ease: 'power3.inOut' });
        gsap.fromTo('.linha', { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: .4, delay: .75, stagger: { each: .07, ease: 'power1.in' }, ease: 'power3.out', overwrite: true });
        gsap.fromTo('.anda', { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: .8, delay: 1.1, ease: 'power3.out', stagger: .08, overwrite: true });
      }
    };
    bs.forEach((b, i) => b.addEventListener('click', () => { roteiro?.kill(); mandar(i); }));
    if (!calmo) {
      mandar(0, .001);
      const vida = gsap.timeline({ paused: true, repeat: -1, yoyo: true }).to('.corpo-rei', { scaleY: 1.018, scaleX: .994, transformOrigin: '50% 100%', duration: 1.5, ease: 'sine.inOut' }, 0).to('.coroa', { y: -4, duration: 1.5, ease: 'sine.inOut' }, 0);
      const olhar = gsap.timeline({ paused: true, repeat: -1, repeatDelay: .8 }).to('.pupilas', { x: 24, y: 2, duration: .35, ease: 'power3.inOut' }, 1).to('.pupilas', { x: 0, y: 0, duration: .35, ease: 'power3.inOut' }, 2);
      const cai = gsap.timeline({ paused: true }); $$('.folha-cai').forEach((f, i) => cai.fromTo(f, { y: -260, x: 0, rotation: -14 }, { y: 380, x: i % 2 ? 26 : -26, rotation: 20, transformOrigin: '50% 50%', duration: 5.2, ease: 'none', repeat: -1 }, i * -1.4 + 4.2));
      roteiro = gsap.timeline({ paused: true }).add(() => mandar(1), 3.6);
      emCena('#sistemas', () => { [vida, olhar, cai].forEach(t => t.play()); if (roteiro.progress() < 1) roteiro.play(); }, () => { [vida, olhar, cai, roteiro].forEach(t => t.pause()); });
    }
  }

  // integração: a esteira não para, e cada máquina acrescenta uma parte ao pedido
  if ($('.fabrica') && !calmo) {
    const trilho = $('#trilho'), total = trilho.getTotalLength(), cargas = $$('.carga').map(g => ({ g, e: [0, 1, 2, 3].map(i => $('.e' + i, g)) }));
    const portas = $$('.portal .luz'), em = [296, 446 + 267 + 100, 446 + 267 + 306], fim = total + 90, relogio = { t: 0 }, vao = fim / 5;
    const aviso = $('.aviso'); let mostrou = null;
    const quadro = () => {
      let perto = false;
      cargas.forEach(({ g, e }, i) => {
        const d = (relogio.t * vao + i * vao) % fim, p = trilho.getPointAtLength(Math.min(d, total));
        const entra = Math.max(0, Math.min(1, (d - (total - 34)) / 34)); g.setAttribute('transform', `translate(${p.x} ${p.y - 24}) scale(${1 - entra * .25})`); g.style.opacity = d >= total ? 0 : 1 - entra;
        e[0].style.opacity = d < em[0] ? 1 : 0; e[1].style.opacity = d < em[0] ? 0 : 1; e[2].style.opacity = d < em[1] ? 0 : 1; e[3].style.opacity = d < em[2] ? 0 : 1;
        if (d > total - 330 && d < total - 10) perto = true;
      });
      portas.forEach((l, k) => { const c = Math.min(...cargas.map((_, i) => Math.abs((relogio.t * vao + i * vao) % fim - em[k]))); l.style.opacity = Math.max(0, .3 * (1 - c / 70)); });
      if (perto !== mostrou) { mostrou = perto; gsap.to(aviso, { opacity: perto ? 1 : 0, y: perto ? 0 : 8, duration: .3, ease: 'power3.out', overwrite: true }); }
    };
    const giro = gsap.to(relogio, { t: 5, duration: 21, ease: 'none', repeat: -1, paused: true, onUpdate: quadro });
    quadro(); emCena('#integracao', () => giro.play(), () => giro.pause());
  }

  // suporte: esvaziar o balde fecha o chamado; consertar o cano resolve
  if ($('.vazamento')) {
    const [bBalde, bCano] = $$('[data-v]'), notas = $$('.nota'), op = (q, o, d = .25) => gsap.to(q, { opacity: o, duration: d, ease: 'power2.out' });
    let n = 3, consertado = false, roteiro;
    const pinga = gsap.timeline({ paused: true, repeat: -1 });
    $$('.g1').forEach((g, i) => pinga.fromTo(g, { y: 0, opacity: 1 }, { y: 64, duration: .5, ease: 'power1.in' }, i * .5).to(g, { opacity: 0, duration: .06 }, i * .5 + .48));
    pinga.fromTo('.g2', { y: 0, opacity: 1, scale: .4, transformOrigin: '50% 0%' }, { scale: 1, duration: .35, ease: 'power1.out' }, 0).to('.g2', { y: 62, duration: .45, ease: 'power1.in' }, .35).to('.g2', { opacity: 0, duration: .04 }, .78).fromTo('.respingo', { opacity: 1, scale: .7, transformOrigin: '50% 100%' }, { opacity: 0, scale: 1.25, duration: .3, ease: 'power2.out', immediateRender: false }, .8);
    const encher = () => gsap.to('.agua', { y: -18, duration: 2.2, ease: 'none', overwrite: true });
    const quebrar = () => { consertado = false; if (!calmo) pinga.play(); op('.gotas', 1); op('.abracadeira, .tecnico, .causa, .feliz, .t-bom', 0); op('.triste, .t-ruim, .racha, .poca, .mancha', 1); gsap.to('.telinha', { fill: '#e5482b', duration: .25 }); gsap.to('.sombra', { opacity: .5, duration: .4 }); gsap.to('.led', { fill: '#ff5a38', duration: .2 }); };
    const esvaziar = () => {
      if (consertado) quebrar();
      gsap.timeline().to('.balde', { rotation: -16, transformOrigin: '50% 100%', duration: .28, ease: 'power3.out' }).to('.agua', { y: 60, duration: .3, ease: 'power2.out', overwrite: true }, .1).to('.balde', { rotation: 0, duration: .35, ease: 'power3.out' }).add(encher);
      const k = n % 3; n++;
      gsap.fromTo(notas[k], { opacity: 0, scale: 1.35, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: .3, delay: .35, ease: 'power3.out' });
    };
    const consertar = () => {
      if (consertado) return; consertado = true;
      const r = gsap.timeline();
      r.set('.tecnico', { x: -360, opacity: 1 }).to('.tecnico', { x: 0, duration: calmo ? 0 : 1.2, ease: 'power3.out' })
        .to('.braco', { rotation: 12, svgOrigin: '322 150', duration: .18, ease: 'power2.inOut', yoyo: true, repeat: 3 }, '>-.1')
        .add(() => { pinga.pause(); op('.gotas, .racha, .respingo', 0, .15); }, '>-.2').fromTo('.abracadeira', { opacity: 0, scale: 1.25, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: .25, ease: 'power3.out' }, '<')
        .to('.causa', { opacity: 1, duration: .3 }, '>.1').to('.poca, .mancha', { opacity: 0, duration: .7 }, '<').to('.agua', { y: 60, duration: .6, overwrite: true }, '<')
        .add(() => { op('.t-ruim, .triste', 0); op('.t-bom, .feliz', 1); gsap.to('.telinha', { fill: '#1668fe', duration: .3 }); gsap.to('.sombra', { opacity: 0, duration: .9, ease: 'power2.out' }); gsap.to('.led', { fill: '#6fe39b', duration: .25, stagger: .12 }); }, '<.2');
    };
    const mao = (b, f) => b.addEventListener('click', () => { roteiro?.kill(); [bBalde, bCano].forEach(x => x.setAttribute('aria-pressed', x === b)); f(); });
    mao(bBalde, esvaziar); mao(bCano, consertar);
    if (!calmo) {
      gsap.set(notas, { opacity: 0 }); n = 0; gsap.set('.agua', { y: 30 });
      roteiro = gsap.timeline({ paused: true }); roteiro.add(encher, 0);
      [1.2, 3.4, 5.6].forEach(t => roteiro.add(() => { bBalde.setAttribute('aria-pressed', true); esvaziar(); }, t));
      roteiro.add(() => { bBalde.setAttribute('aria-pressed', false); bCano.setAttribute('aria-pressed', true); consertar(); }, 7.9);
      emCena('#suporte', () => { if (!consertado) pinga.play(); if (roteiro.progress() < 1) roteiro.play(); }, () => { pinga.pause(); roteiro.pause(); });
    }
  }

  // escolha de software: provar antes de levar
  if ($('.prova')) {
    const botoes = $$('[data-p]'), paletos = $$('.paleto'), caras = $$('.cara'), textos = $$('.veredito'), cabides = $$('.cabide');
    let atual = 2, roteiro;
    const vestir = i => {
      botoes.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
      if (i === atual) return; const sai = atual; atual = i; const d = calmo ? 0 : 1;
      gsap.to(paletos[sai], { opacity: 0, y: -26, duration: .2 * d, ease: 'power2.out', overwrite: true });
      gsap.fromTo(paletos[i], { opacity: 0, y: -46 }, { opacity: 1, y: 0, duration: .45 * d, delay: .1 * d, ease: 'power3.out', overwrite: true });
      gsap.to(cabides, { opacity: k => k === i ? .18 : 1, duration: .25 * d });
      [caras, textos].forEach(g => g.forEach((e, k) => gsap.to(e, { opacity: k === i ? 1 : 0, duration: .18 * d, delay: k === i ? .22 * d : 0, overwrite: true })));
      if (i === 0) gsap.fromTo(paletos[0], { scaleX: .94, transformOrigin: '50% 0%' }, { scaleX: 1, duration: .6 * d, delay: .12 * d, ease: 'power3.out' });
      if (i === 1) gsap.fromTo('.botoes circle', { x: k => k ? -80 : 74, y: -44, opacity: 1 }, { x: k => k ? 50 : -44, y: 150, opacity: 0, duration: .9 * d, delay: .5 * d, ease: 'power1.in' });
      gsap.fromTo('.etiqueta', { rotation: i === 2 ? 0 : -4, svgOrigin: '60 236' }, { rotation: 0, duration: .5 * d, ease: 'power3.out' });
    };
    botoes.forEach((b, i) => b.addEventListener('click', () => { roteiro?.kill(); vestir(i); }));
    if (!calmo) {
      roteiro = gsap.timeline({ paused: true }).add(() => vestir(0), .1).add(() => vestir(1), 3).add(() => vestir(2), 5.9);
      emCena('#software', () => { if (roteiro.progress() < 1) roteiro.play(); }, () => roteiro.pause());
    }
  }

  // comparação: no celular, uma coluna do mercado por vez
  $$('.escolher button').forEach((b, _, todos) => b.addEventListener('click', () => {
    todos.forEach(x => x.setAttribute('aria-pressed', x === b));
    $('.mercado table').dataset.ver = b.dataset.c;
  }));

  // quem somos: as pastas sobem da gaveta; as frases são riscadas quando aparecem
  if (!calmo && $('.arquivo')) {
    gsap.timeline({ delay: .3 }).fromTo('.pastas li', { y: i => 90 * (7 - i) }, { y: 0, duration: .95, ease: 'power3.out', stagger: .07, clearProps: 'transform' })
      .fromTo('.pastas em', { opacity: 0, scale: 1.7 }, { opacity: 1, scale: 1, duration: .28, ease: 'power3.in' }, '+=.1');
    $$('.ouvir li').forEach(li => gsap.fromTo(li.querySelector('q'), { '--risco': '0%' }, { '--risco': '100%', duration: .7, ease: 'power2.inOut', scrollTrigger: { trigger: li, start: 'top 62%', once: true } }));
  }

  // metodologia: a régua é lida de cima para baixo e para na primeira resposta que basta
  if ($('.regua')) {
    const niveis = $$('.regua li'), casos = $$('.casos button'), fala = $('.veredito');
    let relogio;
    const descer = b => {
      clearTimeout(relogio); fala.textContent = '';
      casos.forEach(x => x.setAttribute('aria-pressed', x === b));
      niveis.forEach(l => l.classList.remove('desceu', 'parou'));
      const n = +b.dataset.n;
      const passo = i => {
        niveis.forEach((l, k) => { l.classList.toggle('desceu', k < i); l.classList.toggle('parou', k === i); });
        if (i < n - 1) relogio = setTimeout(passo, 230, i + 1); else fala.textContent = b.dataset.r;
      };
      passo(calmo ? n - 1 : 0);
    };
    casos.forEach(b => b.addEventListener('click', () => descer(b)));
    ScrollTrigger.create({ trigger: '.regua', start: 'top 45%', once: true, onEnter: () => { if (!$('.casos [aria-pressed=true]')) descer(casos.at(-1)); } });
  }

  // software house: o código aparece primeiro; o antes e o depois saem de trás dele
  if (!calmo && $('#faixa')) {
    const deitado = innerWidth > 820, eixo = deitado ? 'xPercent' : 'yPercent', op = { duration: .95, ease: 'power3.inOut' };
    const tl = gsap.timeline({ paused: true });
    tl.fromTo('.antes', { [eixo]: 100 }, { [eixo]: 0, ...op }, .75).fromTo('.depois', { [eixo]: -100 }, { [eixo]: 0, ...op }, .75)
      .fromTo('.antes > *, .depois > *', { opacity: 0 }, { opacity: 1, duration: .35, ease: 'power2.out' }, 1.35);
    if (deitado) tl.fromTo('.l2', { clipPath: 'inset(0 33.3% 0 33.3%)' }, { clipPath: 'inset(0 0% 0 0%)', ...op }, .75);
    tl.progress(.0001).pause();
    ScrollTrigger.create({ trigger: '#faixa', start: 'top 65%', once: true, onEnter: () => tl.play() });
  }

  // ---------- cena 3D ----------
  const temGL = (() => { try { // sem placa de vídeo a cena trava a página: nesse caso fica a imagem parada
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    const i = gl.getExtension('WEBGL_debug_renderer_info'), nome = i ? gl.getParameter(i.UNMASKED_RENDERER_WEBGL) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return !/swiftshader|llvmpipe|softpipe|basic render|software/i.test(nome);
  } catch { return false; } })();
  const poupar = navigator.connection?.saveData;

  async function ligar() {
    const canvas = $('#cena');
    const { criarCena } = await import('./cena.js');
    const cena = await criarCena(canvas), e = cena.estado;
    window.__cena = cena;

    if (calmo) { // cena parada: gavetas já abertas, sem história presa à rolagem
      e.abrir.fill(1); cena.desenhar(); raiz.classList.add('cena-pronta');
      addEventListener('resize', () => { cena.medir(); cena.desenhar(); });
      return;
    }
    raiz.classList.add('com-historia');

    // 1. abertura: as gavetas se abrem sozinhas, em ritmo irregular
    const ordem = [1, 4, 0, 6, 3, 8, 2, 5, 9, 7], espera = [.5, 1.25, 1.6, 2.4, 2.65, 3.3, 3.5, 4.2, 4.5, 5];
    ordem.forEach((g, i) => gsap.to(e.abrir, { [g]: 1, duration: 1.5, delay: espera[i], ease: 'power3.out' }));

    // 2. história: três frases, uma cena, tudo no dedo de quem rola
    const passos = $$('.passo');
    gsap.set(passos.slice(1), { autoAlpha: 0, y: 28 });
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.historia', start: 'top top', end: 'bottom bottom', scrub: .7 } });
    tl.to(e, { juntar: 1, duration: 2.6 }, .15)
      .to({}, { duration: .5 })
      .addLabel('resolver')
      .to(passos[0], { autoAlpha: 0, y: -28, duration: .25 }, 'resolver')
      .to(passos[1], { autoAlpha: 1, y: 0, duration: .35 }, 'resolver+=.25')
      .to(e, { virar: 1, duration: 1.1, ease: 'power2.inOut' }, 'resolver')
      .to(e, { paineis: 1, duration: .9, ease: 'power3.out' }, 'resolver+=.9')
      .to({}, { duration: .9 })
      .addLabel('conferir')
      .to(passos[1], { autoAlpha: 0, y: -28, duration: .25 }, 'conferir')
      .to(passos[2], { autoAlpha: 1, y: 0, duration: .35 }, 'conferir+=.25')
      .to(e, { recolher: 1, duration: .8, ease: 'power2.inOut' }, 'conferir')
      .to(e, { fechado: 1, duration: 1.5 }, 'conferir+=.55')
      .to(e, { time: 1, duration: 1.7 }, 'conferir+=.5')
      .to({}, { duration: .7 });

    gsap.to(e, { deriva: 1, ease: 'none', scrollTrigger: { trigger: '.abertura', start: 'top top', end: 'bottom top', scrub: .5 } });
    // a câmera troca de lugar enquanto a cena está coberta pela seção azul
    ScrollTrigger.create({ trigger: '.historia', start: 'top bottom', onEnter: () => { e.historia = 1; e.deriva = 0; gsap.killTweensOf(e.abrir); e.abrir.fill(1); }, onLeaveBack: () => { e.historia = 0; } });

    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const mx = gsap.quickTo(e, 'mx', { duration: 1.2, ease: 'power3' }), my = gsap.quickTo(e, 'my', { duration: 1.2, ease: 'power3' });
      addEventListener('pointermove', ev => { mx(ev.clientX / innerWidth * 2 - 1); my(ev.clientY / innerHeight * 2 - 1); }, { passive: true });
    }
    // só desenha quando a cena aparece
    const vistos = new Set();
    const olheiro = new IntersectionObserver(l => l.forEach(i => i.isIntersecting ? vistos.add(i.target) : vistos.delete(i.target)));
    $$('.abertura, .historia').forEach(s => olheiro.observe(s));
    let quadros = 0, soma = 0, antes = 0; // aparelho lento: baixa a definição da cena uma vez
    gsap.ticker.add(() => {
      if (!vistos.size || window.__parar) { antes = 0; return; }
      const agora = performance.now();
      if (antes && quadros < 90 && ++quadros > 30) { soma += agora - antes; if (quadros === 90 && soma / 60 > 30) cena.aliviar(); }
      antes = agora; cena.desenhar();
    });
    let larg = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== larg || innerWidth > 760) { larg = innerWidth; cena.medir(); } });
    cena.desenhar();
    raiz.classList.add('cena-pronta');
    ScrollTrigger.refresh();
    if (location.hash) $(location.hash)?.scrollIntoView();
  }
  const partir = () => ligar().catch(erro => { console.warn('Cena 3D indisponível:', erro); raiz.classList.remove('com-historia'); });
  if ($('#cena') && temGL && !poupar) {
    const depois = () => 'requestIdleCallback' in window ? requestIdleCallback(partir, { timeout: 1500 }) : setTimeout(partir, 200);
    document.readyState === 'complete' ? depois() : addEventListener('load', depois);
  }
}
