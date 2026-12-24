// Integração: sem ligação, o mesmo pedido é digitado três vezes e um número sai errado; ligados, os sistemas concordam.
{
  const cena = document.querySelector('svg.ligar');
  if (cena) {
    const pe = cena.parentElement.querySelector('.in-pe'), botao = pe.querySelector('button'), fala = pe.querySelector('p');
    const viva = window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const q = s => [...cena.querySelectorAll(s)];
    const SAI = 'power3.out', CAI = 'power2.in';
    let tl, visivel = false;
    const rotulo = ok => {
      cena.dataset.ok = ok ? '1' : '0'; botao.setAttribute('aria-pressed', ok);
      botao.textContent = ok ? 'Desligar os sistemas' : 'Ligar os sistemas';
      fala.textContent = ok ? 'Entrou uma vez. Os três concordam.' : 'O mesmo pedido, digitado três vezes.';
    };
    const PARTES = '.in-sis,.in-luz,.in-alerta,.in-certo,.in-olhos,.in-bravo,.in-feliz,.in-ok,.in-ruim,.in-placa,.in-maos,.in-rita,.in-cab,.in-olho,.in-tensa,.in-calma,.in-suor,.in-bracoE,.in-bracoD,.in-bracoF,.in-fone,.in-gancho,.in-trim,.in-folha,.in-balao,.in-selo,.in-num';
    const limpar = () => { tl?.kill(); gsap.set(q(PARTES), { clearProps: 'all' }); };
    const diz = (t, a, em, fica) => { t.fromTo(q(a), { opacity: 0, scale: .9, transformOrigin: '50% 100%' }, { opacity: 1, scale: 1, duration: .22, ease: 'back.out(2)' }, em); if (fica) t.to(q(a), { opacity: 0, duration: .14 }, em + fica); };
    const digita = (t, em, n) => ['.in-bracoE', '.in-bracoD'].forEach((b, k) => t.to(q(b), { y: -13, duration: .08, ease: SAI, yoyo: true, repeat: n }, em + k * .08));
    const olha = (t, em, x, r) => t.to(q('.in-cab'), { x, rotation: r, transformOrigin: '50% 90%', duration: .22, ease: SAI }, em).to(q('.in-olho'), { x: x * .5, y: -4, duration: .18, ease: SAI }, em);

    const bagunca = () => {
      limpar();
      gsap.set(q('.in-balao,.in-alerta,.in-bravo,.in-ok,.in-ruim,.in-trim,.in-suor,.in-folha'), { opacity: 0 });
      tl = gsap.timeline({ repeat: -1, repeatDelay: .2 });
      // pedidos caem na mesa, um em cima do outro, enquanto ela digita
      q('.in-folha').forEach((f, i) => tl.fromTo(f, { y: -170, opacity: 0, rotation: i % 2 ? 20 : -18, transformOrigin: '50% 50%' }, { y: 0, opacity: 1, rotation: 0, duration: .34, ease: CAI }, .1 + i * .8));
      [['.s1', -14, -7, .3, '.n1'], ['.s2', 0, 0, 1.5, '.n2']].forEach(([s, x, r, em, b]) => {
        olha(tl, em, x, r); digita(tl, em + .15, 7); diz(tl, b, em + .1, .85);
        tl.fromTo(q(s + ' .in-ok'), { opacity: 0, scale: 1.5, transformOrigin: '50% 60%' }, { opacity: 1, scale: 1, duration: .22, ease: SAI }, em + .75).to(q(s), { y: 6, duration: .08, yoyo: true, repeat: 1 }, em + .75);
      });
      // o telefone toca bem na terceira vez
      olha(tl, 2.7, 14, 7); digita(tl, 2.85, 7);
      tl.set(q('.in-trim'), { opacity: 1 }, 2.8).to(q('.in-fone'), { rotation: 5, transformOrigin: '50% 100%', duration: .05, yoyo: true, repeat: 25 }, 2.8).to(q('.in-gancho'), { y: -10, duration: .07, yoyo: true, repeat: 17 }, 2.8).set(q('.in-trim'), { opacity: 0 }, 4.2)
        .to(q('.in-rita'), { y: -10, duration: .1, ease: SAI, yoyo: true, repeat: 1 }, 2.9).to(q('.in-suor'), { opacity: 1, duration: .15 }, 3).to(q('.in-suor'), { y: 26, opacity: 0, duration: .7, ease: CAI }, 3.3);
      tl.fromTo(q('.in-ruim'), { opacity: 0, scale: 1.7, transformOrigin: '50% 60%' }, { opacity: 1, scale: 1, duration: .24, ease: 'back.out(2)' }, 3.5);
      diz(tl, '.n3', 3.6, .9);
      // os três percebem e brigam
      tl.to(q('.in-olhos'), { y: 3, duration: .12 }, 3.9).to(q('.in-alerta,.in-bravo'), { opacity: 1, duration: .15 }, 3.95);
      tl.to(q('.s1'), { rotation: 6, transformOrigin: '50% 0%', duration: .13, ease: SAI, yoyo: true, repeat: 9 }, 4.1).to(q('.s3'), { rotation: -6, transformOrigin: '50% 0%', duration: .13, ease: SAI, yoyo: true, repeat: 9 }, 4.16).to(q('.s2'), { y: 9, duration: .11, yoyo: true, repeat: 11 }, 4.1);
      olha(tl, 4.5, 0, 0); diz(tl, '.n4', 4.6, 1.7);
      tl.to(q('.in-cab'), { rotation: -5, duration: .2, yoyo: true, repeat: 5 }, 4.8);
      tl.to(q('.in-folha'), { x: -190, rotation: -30, duration: .4, ease: CAI, stagger: .05 }, 6.2).to(q('.in-alerta,.in-bravo,.in-ruim,.in-ok'), { opacity: 0, duration: .2 }, 6.5);
    };

    const ordem = () => {
      limpar();
      gsap.set(q('.in-balao,.in-selo,.in-maos,.in-bracoF'), { opacity: 0 }); gsap.set(q('.in-bracoD,.in-gancho'), { opacity: 1 });
      tl = gsap.timeline();
      // a resposta vem no toque: os três se dão as mãos
      tl.fromTo(q('.in-sis'), { y: -10 }, { y: 0, duration: .28, ease: 'back.out(3)', stagger: .05 }, 0)
        .fromTo(q('.in-maos'), { opacity: 0, scaleX: .4, transformOrigin: '50% 50%' }, { opacity: 1, scaleX: 1, duration: .24, ease: 'back.out(2)', stagger: .06 }, .1)
        .fromTo(q('.in-num .in-ok'), { scale: 1.6, opacity: 0, transformOrigin: '50% 60%' }, { scale: 1, opacity: 1, duration: .28, ease: 'back.out(2)', stagger: .07 }, .3)
        .to(q('.in-sis'), { y: -12, duration: .15, ease: SAI, yoyo: true, repeat: 1, stagger: .07 }, .7);
      // ela tem tempo de atender
      tl.set(q('.in-trim'), { opacity: 1 }, 1).to(q('.in-gancho'), { y: -10, duration: .07, yoyo: true, repeat: 7 }, 1).set(q('.in-trim'), { opacity: 0 }, 1.6)
        .to(q('.in-cab'), { x: 8, rotation: 5, transformOrigin: '50% 90%', duration: .2, ease: SAI }, 1.15)
        .to(q('.in-bracoD'), { opacity: 0, duration: .08 }, 1.6).to(q('.in-gancho'), { x: -110, y: -60, rotation: -60, opacity: 0, transformOrigin: '50% 50%', duration: .28, ease: SAI }, 1.5)
        .fromTo(q('.in-bracoF'), { opacity: 0, y: 40, rotation: 12, transformOrigin: '50% 100%' }, { opacity: 1, y: 0, rotation: 0, duration: .28, ease: 'back.out(1.8)' }, 1.62);
      diz(tl, '.n5', 1.95);
      tl.to(q('.in-cab'), { rotation: 9, duration: .22, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 2.1).to(q('.in-cab'), { rotation: 4, x: 5, duration: .25, ease: SAI }, 3)
        .fromTo(q('.in-selo'), { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: .4, ease: 'back.out(1.8)' }, 2.7);
    };
    botao.addEventListener('click', () => { const ok = cena.dataset.ok !== '1'; rotulo(ok); if (viva) { ok ? ordem() : bagunca(); if (!visivel) tl.pause(); } });
    if (viva) new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (!tl) { if (visivel) bagunca(); } else visivel ? tl.resume() : tl.pause(); }, { threshold: .3 }).observe(cena);
  }
}
