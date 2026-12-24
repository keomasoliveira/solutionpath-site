// Virada de loja: sem combinar, a confusão se repete; combinando, a loja anda e chega a um final.
{
  const raiz = document.querySelector('.virada');
  if (raiz) {
    const botao = raiz.querySelector('button'), fala = raiz.querySelector('.v-pe p'), cena = raiz.querySelector('svg');
    const viva = window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const q = s => [...cena.querySelectorAll(s)];
    const PESADO = 'power2.in', SAI = 'power3.out';
    let tl, visivel = false;

    const rotulo = ok => {
      raiz.dataset.ok = ok ? '1' : '0';
      botao.setAttribute('aria-pressed', ok);
      botao.textContent = ok ? 'Virar sem combinar' : 'Combinar antes de virar';
      fala.textContent = ok ? 'Critérios combinados: a fila anda.' : 'Virada sem combinar: a loja trava.';
    };
    const limpar = () => {
      tl?.kill();
      gsap.set(q('.vl-gente,.vl-tronco,.vl-braco-d,.vl-balao,.vl-prod,.vl-tela,.vl-maquina,.vl-faixa,.vl-sacola,.vl-cupom,.vl-papel,.vl-feliz,.vl-bravo,.vl-t-ok,.vl-t-erro'), { clearProps: 'all' });
    };
    const diz = (t, alvo, em, fica = 1.2) => t
      .fromTo(q(alvo), { opacity: 0, scale: .9, transformOrigin: '50% 100%' }, { opacity: 1, scale: 1, duration: .24, ease: 'back.out(2)' }, em)
      .to(q(alvo), { opacity: 0, duration: .16 }, em + fica);
    const pula = (t, alvo, em, vezes = 1) => t.to(q(alvo), { y: -14, duration: .14, ease: SAI, yoyo: true, repeat: vezes * 2 - 1 }, em);
    const braco = (t, quem, em, ang = -130) => t
      .to(q(quem + ' .vl-braco-d'), { rotation: ang, transformOrigin: '8% 6%', duration: .22, ease: 'back.out(2)' }, em)
      .to(q(quem + ' .vl-braco-d'), { rotation: 0, duration: .25, ease: SAI }, em + 1);
    const treme = (t, em) => t.to(q('.vl-maquina'), { x: 8, duration: .05, yoyo: true, repeat: 7 }, em)
      .to(q('.vl-tela'), { rotation: 4, transformOrigin: '50% 100%', duration: .08, yoyo: true, repeat: 3 }, em);

    const bagunca = () => {
      limpar();
      gsap.set(q('.vl-balao'), { opacity: 0 });
      tl = gsap.timeline({ repeat: -1, repeatDelay: .3 });
      diz(tl, '.vl-b1', .1); braco(tl, '.vl-c1', .1); pula(tl, '.vl-c1', .15, 2);
      treme(tl, .9);
      q('.vl-papel').forEach((p, i) => {
        const em = 1 + i * .07, lado = i % 2 ? 1 : -1;
        tl.fromTo(p, { opacity: 1, x: 0, y: 0, rotation: 0 }, { x: lado * (30 + i * 16), y: -90 - i * 8, rotation: lado * 80, transformOrigin: '50% 50%', duration: .35, ease: SAI }, em)
          .to(p, { y: 190, x: lado * (60 + i * 22), rotation: lado * 200, duration: .6, ease: PESADO }, em + .35)
          .to(p, { opacity: 0, duration: .2 }, em + 1.1);
      });
      diz(tl, '.vl-b2', 1.5); tl.to(q('.vl-atendente .vl-tronco'), { y: 8, duration: .2, yoyo: true, repeat: 3 }, 1.5);
      q('.vl-prod').filter((_, i) => i % 3 === 1).forEach((p, i) => {
        const em = 2.8 + i * .07;
        tl.to(p, { rotation: i % 2 ? 14 : -14, transformOrigin: '50% 100%', duration: .12 }, em)
          .to(p, { y: 290 - Math.floor(i / 3) * 40, rotation: i % 2 ? 110 : -100, transformOrigin: '50% 50%', duration: .5, ease: PESADO }, em + .12)
          .to(p, { y: '-=14', duration: .12, yoyo: true, repeat: 1, ease: SAI }, em + .62);
      });
      diz(tl, '.vl-b3', 3.1); pula(tl, '.vl-c2', 3.5);
      diz(tl, '.vl-b4', 4.5, 1); braco(tl, '.vl-c3', 4.5, -110);
      tl.to(q('.vl-c3'), { x: -170, duration: .9, ease: PESADO }, 5.3).to(q('.vl-c2,.vl-c1'), { x: -14, duration: .3, ease: SAI, stagger: .06 }, 5.6).to({}, { duration: .5 });
      tl.to(q('.vl-prod,.vl-c1,.vl-c2'), { opacity: 0, duration: .25 }, 6.4);
    };

    const ordem = () => {
      limpar();
      gsap.set(q('.vl-balao,.vl-faixa,.vl-sacola,.vl-cupom'), { opacity: 0 });
      tl = gsap.timeline();
      tl.fromTo(q('.vl-tela'), { scale: .92, transformOrigin: '50% 100%' }, { scale: 1, duration: .28, ease: 'back.out(2.4)' }, 0)
        .fromTo(q('.vl-prod'), { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: .25, ease: SAI, stagger: .045 }, .05);
      ['.vl-c1', '.vl-c2', '.vl-c3'].forEach((c, i) => {
        const em = .5 + i * 1.05;
        tl.fromTo(q('.vl-cupom'), { y: 54, opacity: 0 }, { y: 0, opacity: 1, duration: .28, ease: SAI, immediateRender: false }, em)
          .to(q('.vl-cupom'), { opacity: 0, y: -10, duration: .18 }, em + .7)
          .fromTo(q(c + ' .vl-sacola'), { opacity: 0, scale: .9, transformOrigin: '50% 0%' }, { opacity: 1, scale: 1, duration: .25, ease: 'back.out(2.5)' }, em + .2);
        pula(tl, c, em + .35);
        tl.to(q(c), { x: -360, duration: .75, ease: 'power2.in' }, em + .65).to(q(c), { opacity: 0, duration: .15 }, em + 1.25);
      });
      diz(tl, '.vl-bok', .7, 2.4); braco(tl, '.vl-atendente', .7, -125); pula(tl, '.vl-atendente', 3.6, 2);
      tl.fromTo(q('.vl-faixa'), { y: -120, opacity: 0 }, { y: 0, opacity: 1, duration: .5, ease: 'back.out(1.7)' }, 3.7);
    };

    botao.addEventListener('click', () => {
      const ok = raiz.dataset.ok !== '1';
      rotulo(ok);
      if (viva) { ok ? ordem() : bagunca(); if (!visivel) tl.pause(); }
    });
    if (viva) new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      if (!tl) { if (visivel) bagunca(); } else visivel ? tl.resume() : tl.pause();
    }, { threshold: .3 }).observe(cena);
  }
}
