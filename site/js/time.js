// Time: em salas separadas, o chamado passa adiante e volta; juntos, todos olham para a mesma Evidência.
{
  const cena = document.querySelector('svg.juntar');
  if (cena) {
    const pe = cena.parentElement.querySelector('.tm-pe'), botao = pe.querySelector('button'), fala = pe.querySelector('p');
    const viva = window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const q = s => [...cena.querySelectorAll(s)];
    const SAI = 'power3.out', CAI = 'power2.in';
    let tl, visivel = false;
    const rotulo = ok => {
      cena.dataset.ok = ok ? '1' : '0'; botao.setAttribute('aria-pressed', ok);
      botao.textContent = ok ? 'Separar de novo' : 'Juntar o time';
      fala.textContent = ok ? 'Um registro só, e uma data para decidir.' : 'Cada um faz a sua parte. E ele volta.';
    };
    const PARTES = '.tm-gente,.tm-cab,.tm-olho,.tm-tensa,.tm-calma,.tm-braco,.tm-sala,.tm-parede,.tm-placa,.tm-card,.tm-e,.tm-evid,.tm-cal,.tm-mes,.tm-dia,.tm-balao,.tm-selo';
    const limpar = () => { tl?.kill(); gsap.set(q(PARTES), { clearProps: 'all' }); };
    const diz = (t, a, em, fica) => { t.fromTo(q(a), { opacity: 0, scale: .9, transformOrigin: '50% 100%' }, { opacity: 1, scale: 1, duration: .22, ease: 'back.out(2)' }, em); if (fica) t.to(q(a), { opacity: 0, duration: .14 }, em + fica); };
    const olha = (t, g, em, x, r) => { t.to(q(g + ' .tm-cab'), { rotation: r, transformOrigin: '50% 100%', duration: .22, ease: SAI }, em); t.to(q(g + ' .tm-olho'), { x, duration: .16, ease: SAI }, em); };
    const estado = (t, e, em) => { t.set(q('.tm-e'), { opacity: 0 }, em).set(q(e), { opacity: 1 }, em).fromTo(q('.tm-card'), { scale: 1.16, transformOrigin: '50% 50%' }, { scale: 1, duration: .25, ease: 'back.out(3)' }, em); };
    // o chamado vai por cima da parede e cai com peso na mesa do outro
    const passa = (t, quem, em, de, para, alto, dur = .62) => {
      t.set(q(quem + ' .tm-braco'), { opacity: 1 }, em).fromTo(q(quem + ' .tm-braco'), { rotation: 40, transformOrigin: '20% 100%' }, { rotation: -14, duration: .2, ease: SAI }, em).set(q(quem + ' .tm-braco'), { opacity: 0 }, em + .5)
        .to(q(quem), { y: -12, duration: .13, ease: SAI, yoyo: true, repeat: 1 }, em)
        .fromTo(q('.tm-card'), { x: de }, { x: para, duration: dur, ease: 'none' }, em + .1)
        .to(q('.tm-card'), { y: -alto, duration: dur / 2, ease: 'power2.out' }, em + .1).to(q('.tm-card'), { y: 0, duration: dur / 2, ease: CAI }, em + .1 + dur / 2)
        .to(q('.tm-card'), { rotation: '+=360', transformOrigin: '50% 50%', duration: dur, ease: 'none' }, em + .1);
    };
    const susto = (t, g, em) => t.to(q(g), { y: 7, duration: .07, yoyo: true, repeat: 3 }, em);

    const bagunca = () => {
      limpar();
      gsap.set(q('.tm-balao'), { opacity: 0 }); gsap.set(q('.tm-e3'), { opacity: 0 }); gsap.set(q('.tm-e1,.tm-m1'), { opacity: 1 }); gsap.set(q('.tm-m2'), { opacity: 0 });
      tl = gsap.timeline({ repeat: -1, repeatDelay: .25 });
      diz(tl, '.tm-b1', .15, 1.05); passa(tl, '.tm-g1', 1.1, 0, 213, 220); susto(tl, '.tm-g2', 1.82);
      diz(tl, '.tm-b2', 2, 1.3); tl.to(q('.tm-g2 .tm-cab'), { rotation: -7, transformOrigin: '50% 100%', duration: .14, yoyo: true, repeat: 5 }, 2.05); passa(tl, '.tm-g2', 3.2, 213, 426, 220); susto(tl, '.tm-g3', 3.92);
      estado(tl, '.tm-e2', 4.25); tl.to(q('.tm-g3'), { y: 9, duration: .08, yoyo: true, repeat: 1 }, 4.2); diz(tl, '.tm-b3', 4.3, 1);
      // vira o mês, e o mesmo chamado volta para quem percebeu
      tl.to(q('.tm-cal'), { rotation: 8, transformOrigin: '50% 0%', duration: .09, yoyo: true, repeat: 5 }, 5.3).to(q('.tm-m1'), { y: 26, opacity: 0, duration: .2 }, 5.35).fromTo(q('.tm-m2'), { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: .24, ease: SAI }, 5.5);
      estado(tl, '.tm-e3', 5.9);
      tl.to(q('.tm-card'), { x: 0, duration: .9, ease: 'none' }, 6.3).to(q('.tm-card'), { y: -250, duration: .45, ease: 'power2.out' }, 6.3).to(q('.tm-card'), { y: 0, duration: .45, ease: CAI }, 6.75);
      susto(tl, '.tm-g1', 7.2);
      olha(tl, '.tm-g1', 7.3, 4, 7); olha(tl, '.tm-g2', 7.36, -4, -6); olha(tl, '.tm-g3', 7.42, -5, -9); diz(tl, '.tm-b4', 7.5, 2);
      olha(tl, '.tm-g2', 8.5, 4, 6); tl.to(q('.tm-cab'), { rotation: 0, duration: .25 }, 9.5).to(q('.tm-olho'), { x: 0, duration: .2 }, 9.5);
    };

    const ordem = () => {
      limpar();
      gsap.set(q('.tm-balao,.tm-selo,.tm-dia'), { opacity: 0 }); gsap.set(q('.tm-sala,.tm-parede,.tm-placa,.tm-card,.tm-m2'), { opacity: 1 });
      tl = gsap.timeline();
      // as paredes sobem no toque, e as três mesas viram uma
      tl.to(q('.tm-parede'), { y: -560, duration: .5, ease: CAI, stagger: .06 }, 0).to(q('.tm-placa'), { y: -70, duration: .28, ease: CAI, stagger: .05 }, 0).to(q('.tm-sala'), { opacity: 0, duration: .4 }, .1)
        .fromTo(q('.tm-g1'), { x: 0 }, { x: -37, duration: .5, ease: 'back.out(1.4)' }, .4).fromTo(q('.tm-g2'), { x: 0 }, { x: -92, duration: .5, ease: 'back.out(1.4)' }, .45).fromTo(q('.tm-g3'), { x: 0 }, { x: -141, duration: .5, ease: 'back.out(1.4)' }, .5)
        .fromTo(q('.tm-g4'), { x: 190, opacity: 1 }, { x: 0, duration: .55, ease: 'back.out(1.3)' }, .7)
        .to(q('.tm-g4'), { y: -10, duration: .12, yoyo: true, repeat: 3 }, .7);
      // o chamado vira Evidência no meio da mesa
      tl.to(q('.tm-card'), { x: 213, y: 90, scale: 1.3, transformOrigin: '50% 50%', duration: .38, ease: CAI }, .75).to(q('.tm-card'), { opacity: 0, duration: .1 }, 1.1)
        .fromTo(q('.tm-evid'), { opacity: 0, scale: .9, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: .3, ease: 'back.out(2.2)' }, 1.08)
        .to(q('.tm-gente'), { y: 5, duration: .07, yoyo: true, repeat: 1 }, 1.12);
      tl.to(q('.tm-olho'), { y: 5, duration: .18, stagger: .05 }, 1.3).to(q('.tm-cab'), { rotation: i => [6, 3, -3, -6][i], transformOrigin: '50% 100%', duration: .25, ease: SAI }, 1.3);
      diz(tl, '.tm-b5', 1.7, 1.7);
      tl.to(q('.tm-olho'), { y: 0, duration: .16 }, 2.2).to(q('.tm-g1 .tm-cab,.tm-g2 .tm-cab,.tm-g3 .tm-cab'), { y: 5, duration: .14, yoyo: true, repeat: 3, stagger: .07 }, 2.5);
      // decidem numa data marcada
      tl.to(q('.tm-m2'), { opacity: 0, duration: .15 }, 3.3).fromTo(q('.tm-dia'), { opacity: 0, scale: 1.7, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: .26, ease: 'back.out(2)' }, 3.4).to(q('.tm-cal'), { rotation: -6, transformOrigin: '50% 0%', duration: .1, yoyo: true, repeat: 3 }, 3.5)
        .fromTo(q('.tm-selo'), { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: .4, ease: 'back.out(1.7)' }, 3.9)
        .to(q('.tm-gente'), { y: -12, duration: .14, ease: SAI, yoyo: true, repeat: 1, stagger: .06 }, 4.05);
    };
    botao.addEventListener('click', () => { const ok = cena.dataset.ok !== '1'; rotulo(ok); if (viva) { ok ? ordem() : bagunca(); if (!visivel) tl.pause(); } });
    if (viva) new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (!tl) { if (visivel) bagunca(); } else visivel ? tl.resume() : tl.pause(); }, { threshold: .3 }).observe(cena);
  }
}
