// Topo: o cliente escolhe o problema e a frequência, e vê o próprio ano acender, um quadrado por vez que o time parou.
{
  const raiz = document.querySelector('.hq');
  if (raiz) {
    const um = s => raiz.querySelector(s), q = s => [...raiz.querySelectorAll(s)];
    const viva = window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const chips = q('.hq-chips button'), saida = um('output'), num = um('.hq-n b'), leg = um('.hq-n span'), log = um('.hq-log'), estado = um('.hq-b span'), nome = um('.hq-b b'), bt = um('.bt'), grade = um('.hq-ano'), frase = um('.hq-r');
    const LOGS = {
      1: [['abrindo o relatório'], ['99%. ainda carregando', 'e'], ['o cliente espera no balcão'], ['travou. abre de novo', 'e']],
      2: [['no sistema: 10'], ['na prateleira: 7'], ['faltam 3', 'e'], ['conta tudo de novo', 'e']],
      3: [['pedido 318 na planilha'], ['pedido 318 no sistema'], ['pedido 318 na nota'], ['um número saiu errado', 'e']],
      4: [['chamado aberto'], ['chamado encerrado'], ['↺ REABERTA', 'r'], ['o mesmo motivo de antes', 'e']],
      5: [['quem sabe mexer nisso?'], ['só uma pessoa'], ['hoje ela não veio', 'e'], ['o time espera', 'e']]
    };
    const CALMO = [['causa encontrada'], ['resolvido na origem'], ['voltamos para conferir', 'o'], ['não voltou', 'o']];
    const m = { forca: 0, cheio: 0, vezes: 3 }, SEMANAS = 52, LINHAS = 10;
    const solta = window.chamados ? chamados(raiz, um('.hq-fx'), m) : () => {};
    let tl, dor = 1, visivel = false, alivio = false;

    const desenha = () => {
      const d = Math.min(devicePixelRatio || 1, 2), L = grade.clientWidth, passo = L / SEMANAS, lado = passo * .74, A = passo * LINHAS; if (!L) return;
      if (grade.width !== Math.round(L * d)) { grade.width = Math.round(L * d); grade.height = Math.round(A * d); }
      const c = grade.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, L, A);
      for (let s = 0; s < SEMANAS; s++) for (let l = 0; l < LINHAS; l++) {
        const aceso = l < m.vezes && s * 1.0 + l * .6 <= m.cheio * (SEMANAS + 6);
        c.fillStyle = !aceso ? '#17306d' : alivio ? '#1668fe' : '#ffc53d'; c.fillRect(s * passo, (LINHAS - 1 - l) * passo, lado, lado);
      }
    };
    const linha = ([t, c = '']) => { const li = document.createElement('li'); li.textContent = t; li.className = c; log.append(li); while (log.children.length > 4) log.firstChild.remove(); if (viva) digita(li); };
    const conta = v => { num.textContent = m.vezes === 10 ? '520+' : Math.round(v); };
    const enche = () => {
      const total = m.vezes * 52, c = { v: +num.textContent.replace('+', '') || 0 };
      if (!viva) { m.cheio = 1; conta(total); desenha(); return; }
      gsap.killTweensOf(m, 'cheio'); m.cheio = 0; gsap.to(m, { cheio: 1, duration: .7, ease: 'power2.out', onUpdate: desenha });
      gsap.to(c, { v: total, duration: .55, ease: 'power3.out', onUpdate: () => conta(c.v) });
      gsap.fromTo(num, { scale: 1.12, transformOrigin: '0% 60%' }, { scale: 1, duration: .35, ease: 'back.out(3)' });
      gsap.fromTo(um('.hq-t'), { x: 5 }, { x: 0, duration: .04, repeat: 4, yoyo: true, overwrite: true });
    };
    const roda = () => {
      tl?.kill(); if (viva) gsap.set(um('.hq-t'), { x: 0 }); log.textContent = ''; const L = alivio ? CALMO : LOGS[dor];
      if (!viva) { L.forEach(linha); return; }
      tl = gsap.timeline({ repeat: alivio ? 0 : -1, paused: !visivel }); L.forEach((l, i) => { tl.add(() => linha(l), (alivio ? .12 : .95) * i + .02); if (l[1] === 'e' && !alivio) tl.fromTo(um('.hq-t'), { x: 0 }, { x: 4, duration: .04, yoyo: true, repeat: 3, immediateRender: false }, .95 * i + .05); }); if (!alivio) tl.to({}, { duration: 1 });
    };
    const texto = () => {
      const c = chips.find(b => +b.dataset.n === dor), v = m.vezes; saida.textContent = v === 10 ? '10+' : v;
      nome.textContent = c.textContent.toLowerCase(); frase.textContent = `${v === 10 ? 'São mais de 520' : 'São ' + v * 52} vezes por ano. E a causa continua lá.`;
      um('[data-d="-1"]').disabled = v === 1; um('[data-d="1"]').disabled = v === 10;
      bt.href = 'https://wa.me/5519988330968?text=' + encodeURIComponent(`Olá! Vim pelo site. O que trava aqui: ${c.dataset.t}. Acontece umas ${v === 10 ? '10 ou mais' : v} ${v === 1 ? 'vez' : 'vezes'} por semana. Quero parar com isso.`);
    };
    chips.forEach(c => c.addEventListener('click', () => { chips.forEach(o => o.setAttribute('aria-pressed', o === c)); dor = +c.dataset.n; texto(); enche(); roda(); }));
    q('[data-d]').forEach(b => b.addEventListener('click', () => { m.vezes = Math.max(1, Math.min(10, m.vezes + +b.dataset.d)); texto(); enche(); }));
    // no botão, o ano para de repetir
    const respira = on => { if (on === alivio) return; alivio = on; raiz.dataset.ok = on ? '1' : '0'; if (viva) carimba(estado); estado.textContent = on ? 'resolvido na origem' : 'repetindo'; leg.textContent = on ? 'vezes. E se não voltasse?' : 'vezes por ano';
      if (viva) { gsap.killTweensOf(m, 'forca'); gsap.to(m, { forca: on ? .8 : 0, duration: on ? .25 : .5 }); if (on) gsap.to(m, { forca: .05, duration: 1.2, delay: .6 }); m.cheio = 0; gsap.to(m, { cheio: 1, duration: .6, ease: 'power2.out', onUpdate: desenha }); } else desenha(); roda(); };
    bt.addEventListener('pointerenter', () => respira(true)); bt.addEventListener('pointerleave', () => respira(false)); bt.addEventListener('focus', () => respira(true)); bt.addEventListener('blur', () => respira(false));
    addEventListener('resize', desenha); texto(); m.cheio = 1; conta(156); desenha(); roda();
    if (viva) new IntersectionObserver(([e]) => { visivel = e.isIntersecting; solta(visivel); visivel ? tl.resume() : tl.pause(); }, { threshold: .15 }).observe(raiz);
  }
}
