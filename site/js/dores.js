// Dores: cada frase da lista muda a tela do dono da loja, que reage ao problema.
{
  const cena = document.querySelector('svg.dor-c');
  if (cena) {
    const itens = [...document.querySelectorAll('.dores details')];
    const viva = window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const q = s => [...cena.querySelectorAll(s)];
    const SAI = 'power3.out', CAI = 'power2.in';
    let tl, visivel = false, atual = 1;
    const PARTES = '.dr-t,.dr-b,.dr-mon,.dr-dono,.dr-cab,.dr-olho,.dr-sob,.dr-palp,.dr-lesma,.dr-cx,.dr-sete,.dr-dig,.dr-tk,.dr-fe,.dr-re,.dr-bt,.dr-seta,.dr-chave';
    const olha = (t, em, x, y, r) => t.to(q('.dr-olho'), { x, y, duration: .16, ease: SAI }, em).to(q('.dr-cab'), { rotation: r, transformOrigin: '50% 100%', duration: .24, ease: SAI }, em);
    const treme = (t, a, em, n = 5) => t.to(q(a), { rotation: 2.5, transformOrigin: '50% 100%', duration: .06, yoyo: true, repeat: n }, em);
    const susto = (t, em) => t.to(q('.dr-dono'), { y: -14, duration: .1, ease: SAI, yoyo: true, repeat: 1 }, em).to(q('.dr-sob'), { y: -6, duration: .1, yoyo: true, repeat: 1, repeatDelay: .5 }, em);
    const cenas = {
      // a lesma avança um palmo, escorrega e volta; ele cochila e acorda
      1: t => { t.fromTo(q('.dr-lesma'), { x: -130 }, { x: -60, duration: 1.1, ease: 'sine.inOut' }, 0).to(q('.dr-lesma'), { x: 0, duration: 1.2, ease: 'sine.inOut' }, 1.2).to(q('.dr-lesma'), { x: -130, rotation: -5, transformOrigin: '50% 100%', duration: .45, ease: CAI }, 3.6).to(q('.dr-lesma'), { rotation: 0, duration: .15 }, 4.05);
        t.fromTo(q('.dr-palp'), { opacity: 1 }, { opacity: 1, duration: .01 }, 0).to(q('.dr-cab'), { rotation: 13, y: 9, transformOrigin: '50% 100%', duration: 2.4, ease: 'sine.in' }, .8).set(q('.dr-palp'), { opacity: 0 }, 3.6).to(q('.dr-cab'), { rotation: 0, y: 0, duration: .16, ease: SAI }, 3.6); susto(t, 3.6); t.set(q('.dr-palp'), { opacity: 1 }, 4.7); },
      // três caixas somem da prateleira enquanto o sistema continua dizendo dez
      2: t => { olha(t, .1, -5, 0, -5); t.fromTo(q('.dr-cx'), { y: -190, opacity: 0 }, { y: 0, opacity: 1, duration: .3, ease: CAI, stagger: .07 }, .1); treme(t, '.dr-mon', .9, 1);
        t.fromTo(q('.dr-sete'), { scale: 1.6, opacity: 0, transformOrigin: '50% 60%' }, { scale: 1, opacity: 1, duration: .26, ease: 'back.out(2)' }, 1.1); susto(t, 1.3); olha(t, 1.9, -5, 5, -9); olha(t, 2.6, 0, 0, 7); olha(t, 3.3, -5, 3, -6); t.to(q('.dr-cx'), { rotation: 8, transformOrigin: '50% 100%', duration: .08, yoyo: true, repeat: 3, stagger: .05 }, 2.2).to({}, { duration: .4 }, 4.2); },
      // o mesmo pedido, digitado três vezes, cada vez com menos paciência
      3: t => { t.set(q('.dr-dig'), { opacity: 0 }, 0); q('.dr-dig').forEach((d, i) => { const em = .3 + i * 1.05; olha(t, em, -5, i * 3, -4 - i * 3); t.to(q('.dr-dono'), { y: 6, duration: .08, yoyo: true, repeat: 5 }, em).fromTo(d, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: .24, ease: SAI }, em + .5); treme(t, '.dr-mon', em + .55, 1); }); susto(t, 3.5); olha(t, 3.6, 0, 0, 0); t.to({}, { duration: .3 }, 4.6); },
      // encerrado, e o cartão volta pulando para a frente
      4: t => { t.set(q('.dr-re'), { opacity: 0 }, 0).set(q('.dr-fe'), { opacity: 1 }, 0).fromTo(q('.dr-tk'), { y: 0, rotation: 0 }, { y: 230, rotation: 14, transformOrigin: '50% 50%', duration: .4, ease: CAI }, 1).to(q('.dr-sob'), { y: -4, duration: .15 }, 1.1)
          .set(q('.dr-re'), { opacity: 1 }, 1.9).set(q('.dr-fe'), { opacity: 0 }, 1.9).to(q('.dr-tk'), { y: 0, rotation: 0, duration: .38, ease: 'back.out(1.8)' }, 2).to(q('.dr-sob'), { y: 0, duration: .1 }, 2.1); treme(t, '.dr-mon', 2.25); susto(t, 2.25); olha(t, 2.7, -5, 0, -8); olha(t, 3.4, -5, 0, 6); t.to(q('.dr-tk'), { opacity: 0, duration: .15 }, 4.5).set(q('.dr-tk'), { opacity: 1 }, 4.75); },
      // o cursor procura, e a tela só tem botão
      5: t => { [[-110, -70, 0], [90, 40, .8], [-60, 60, 1.6], [110, -80, 2.4], [0, 0, 3.2]].forEach(([x, y, em]) => { t.to(q('.dr-seta'), { x, y, duration: .42, ease: 'power2.inOut' }, em).to(q('.dr-seta'), { scale: .82, transformOrigin: '0% 0%', duration: .07, yoyo: true, repeat: 1 }, em + .5); olha(t, em, -5 + x / 60, y / 25, x / 14); }); t.to(q('.dr-bt'), { x: i => (i % 3 - 1) * 5, y: i => (i % 2 ? 5 : -5), duration: .08, yoyo: true, repeat: 5 }, 3.8); susto(t, 3.9); t.to({}, { duration: .3 }, 4.7); },
      // a chave quase vai, e volta
      6: t => { t.to(q('.dr-chave'), { x: 52, duration: .55, ease: SAI }, .5); olha(t, .5, -5, 2, -8); t.to(q('.dr-chave'), { x: 58, duration: .06, yoyo: true, repeat: 7 }, 1.1); treme(t, '.dr-mon', 1.1, 7); t.to(q('.dr-chave'), { x: 0, duration: .25, ease: CAI }, 1.7); susto(t, 1.75); olha(t, 2.4, 3, 0, 8); t.to(q('.dr-chave'), { x: 30, duration: .5, ease: SAI }, 3).to(q('.dr-chave'), { x: 0, duration: .2, ease: CAI }, 3.7); olha(t, 3.8, 0, 0, 0); t.to({}, { duration: .3 }, 4.3); }
    };
    const toca = n => {
      atual = n; cena.dataset.d = n;
      if (!viva) return;
      tl?.kill(); gsap.set(q(PARTES), { clearProps: 'all' });
      gsap.fromTo(q('.dr-b' + n), { scale: .9, transformOrigin: '50% 100%' }, { scale: 1, duration: .24, ease: 'back.out(2)' });
      tl = gsap.timeline({ repeat: -1, repeatDelay: .15, paused: !visivel }); cenas[n](tl);
    };
    itens.forEach((d, i) => d.addEventListener('toggle', () => { if (!d.open) return; itens.forEach(o => { if (o !== d) o.open = false; }); if (atual !== i + 1) toca(i + 1); }));
    // no celular a cena fica presa no topo: a frase aberta para logo abaixo dela
    const caixa = cena.closest('.dr-c');
    itens.forEach(d => d.querySelector('summary').addEventListener('click', () => setTimeout(() => {
      if (!d.open || innerWidth > 820 || getComputedStyle(caixa).position !== 'sticky') return;
      const falta = d.getBoundingClientRect().top - (parseFloat(getComputedStyle(caixa).top) + caixa.offsetHeight);
      if (falta < 0) scrollBy({ top: falta - 4, behavior: viva ? 'smooth' : 'auto' });
    }, 60)));
    if (viva) new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (!tl) { if (visivel) toca(atual); } else visivel ? tl.resume() : tl.pause(); }, { threshold: .3 }).observe(cena);
  }
}
