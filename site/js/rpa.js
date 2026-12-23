// Automação RPA: à mão, um campo por vez e a fila cresce; com o robô, a fila anda e a dúvida vai para uma pessoa
{
  const R = document.querySelector('.rpa'), $ = s => R.querySelector(s), $$ = s => [...R.querySelectorAll(s)];
  const mesa = $('.r-mesa'), doc = $('.r-doc'), sis = $('.r-sis'), voo = $('.r-voo'), mao = $('.r-gente'), fala = mao.querySelector('span'), botao = $('button'), nota = $('.k-pe p');
  const de = $$('.r-doc dd'), para = $$('.r-sis dd');
  const PEDIDOS = [['Padaria Sol', 'Farinha 25 kg', '10', 'R$ 1.250'], ['Mercado Lua', 'Café 500 g', '48', 'R$ 912'], ['Oficina Três', 'Óleo 1 L', '24', 'R$ 840'], ['Loja Azul', 'Caixa média', '150', 'R$ 675'], ['Café Norte', 'Açúcar 5 kg', '12', 'R$ 264']];
  const ERRO = { 0: '100', 2: '42', 4: '21' }, FALAS = ['De novo…', 'Qual aba era?', 'Copia, cola…', 'Falta muito?', 'Já volto.'];
  const NOTAS = ['Um campo por vez. E a fila só cresce.', 'O robô lança. O que dá dúvida ele separa para uma pessoa.', 'Fila zerada. As dúvidas ficaram para uma pessoa decidir.'];
  let n = { fila: 6, feito: 0, ter: 0 }, i = 0, tl, visivel = false, robo = false;
  const contar = () => Object.keys(n).forEach(k => { const b = $(`[data-n="${k}"]`); if (b.textContent !== String(n[k])) { b.textContent = n[k]; if (window.gsap && !calmo) gsap.fromTo(b, { scale: 1.22, transformOrigin: '0 100%' }, { scale: 1, duration: .3, ease: 'power2.out', overwrite: true }); } });
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const trocar = () => { robo = !robo; R.dataset.robo = +robo; botao.setAttribute('aria-pressed', robo); botao.textContent = robo ? 'Voltar a fazer à mão' : 'Colocar o robô'; nota.textContent = NOTAS[+robo]; };

  if (!window.gsap || calmo) botao.addEventListener('click', () => { trocar(); n = robo ? { fila: 0, feito: 6, ter: 1 } : { fila: 6, feito: 0, ter: 0 }; contar(); });
  else {
    const onde = el => { const a = el.getBoundingClientRect(), m = mesa.getBoundingClientRect(); return { x: a.left - m.left, y: a.top - m.top, w: a.width }; };
    const limpar = () => { para.forEach(d => { d.textContent = ''; d.classList.remove('digita', 'errou'); }); sis.classList.remove('salvo'); voo.textContent = ''; };
    const abrir = (p, falta) => { de.forEach((d, k) => { const v = falta && k === 2 ? 'ilegível' : p[k]; d.textContent = v; d.classList.toggle('vazio', falta && k === 2); }); };
    const ficha = v => { const e = document.createElement('i'); e.textContent = v; voo.append(e); gsap.set(e, { opacity: 0 }); return e; };
    const pronto = () => { if (!visivel) tl.pause(); };

    const aMao = () => {
      const p = PEDIDOS[i % 5], errado = ERRO[i % 5], vez = i++;
      limpar(); abrir(p, false);
      tl = gsap.timeline({ onComplete: aMao });
      tl.from(doc, { x: -26, rotation: -3, opacity: 0, duration: .32, ease: 'power2.out' }).to(mao, { opacity: 1, duration: .15 }, 0);
      p.forEach((v, k) => {
        const a = onde(de[k]), b = onde(para[k]), e = ficha(v), texto = k === 2 && errado ? errado : v, t = { n: 0 };
        tl.add(() => { if (k === 0 || k === 3) fala.textContent = k ? 'Pronto, próximo.' : FALAS[vez % 5]; mao.classList.remove('esq'); })
          .to(mao, { x: a.x + 34, y: a.y + 10, duration: .34, ease: 'power2.inOut' })
          .set(e, { x: a.x, y: a.y - 4, opacity: 1 }).fromTo(e, { scale: 1.15 }, { scale: 1, duration: .14 })
          .add(() => mao.classList.add('esq'))
          .to(e, { x: b.x + 6, y: b.y + 4, duration: .46, ease: 'power2.inOut' }).to(mao, { x: b.x + 44, y: b.y + 20, duration: .46, ease: 'power2.inOut' }, '<')
          .set(e, { opacity: 0 }).add(() => para[k].classList.add('digita'))
          .to(t, { n: texto.length, duration: .045 * texto.length + .1, ease: 'none', onUpdate: () => para[k].textContent = texto.slice(0, Math.ceil(t.n)) })
          .add(() => { para[k].classList.remove('digita'); if (texto !== v) para[k].classList.add('errou'); });
      });
      tl.add(() => { sis.classList.add('salvo'); n.feito++; n.fila = Math.min(19, n.fila + 1); if (errado) { n.ter++; nota.textContent = `Era ${p[2]}. Entrou ${errado}. Ninguém viu.`; } else nota.textContent = NOTAS[0]; contar(); }, '+=.15')
        .to(mao, { x: '+=16', y: '+=14', duration: .3 }).to({}, { duration: errado ? 1.5 : .6 });
      pronto();
    };

    const comRobo = () => {
      const p = PEDIDOS[i % 5], falta = i % 5 === 3; i++;
      limpar(); abrir(p, falta);
      tl = gsap.timeline({ onComplete: comRobo });
      tl.fromTo(doc, { x: -20, y: 0, rotation: 0, opacity: 0, scale: 1 }, { x: 0, opacity: 1, duration: .18, ease: 'power2.out' }).to('.r-olhos', { x: -9, y: 5, duration: .14 }, 0);
      if (falta) {
        const t = onde(doc);
        tl.to('.r-olhos', { keyframes: [{ x: 5 }, { x: -7 }, { x: 0, y: 0 }], duration: .5 }).to('.r-luz', { keyframes: [{ scale: 1.7 }, { scale: 1 }, { scale: 1.7 }, { scale: 1 }], transformOrigin: '50% 50%', duration: .5 }, '<')
          .add(() => { nota.textContent = '“Quantidade ilegível. Esse eu não decido.”'; }, '<')
          .to(doc, { x: mesa.clientWidth * .7, y: -t.y - 90, scale: .16, rotation: 9, opacity: .2, duration: .55, ease: 'power2.in' }, '+=.55')
          .add(() => { n.ter++; n.fila = Math.max(0, n.fila - 1); contar(); }).set(doc, { opacity: 0, x: 0, y: 0, scale: 1, rotation: 0 }).to({}, { duration: .7 }).add(() => nota.textContent = NOTAS[1]);
      } else {
        p.forEach((v, k) => {
          const a = onde(de[k]), b = onde(para[k]), e = ficha(v), t0 = .2 + k * .07;
          tl.set(e, { x: a.x, y: a.y - 4, opacity: 1 }, t0).to(e, { x: b.x + 6, duration: .34, ease: 'power2.inOut' }, t0).to(e, { y: b.y + 5, duration: .34, ease: 'power1.inOut' }, t0)
            .add(() => { e.style.opacity = 0; para[k].textContent = v; }, t0 + .34);
        });
        tl.to('.r-olhos', { x: 0, y: 8, duration: .2 }, .4).add(() => { sis.classList.add('salvo'); n.feito++; n.fila = Math.max(0, n.fila - 1); contar(); }, '>').fromTo('.r-robo', { y: 0 }, { y: -5, duration: .1, yoyo: true, repeat: 1 }, '<').to({}, { duration: .3 });
      }
      if (n.fila <= 1) tl.add(() => { nota.textContent = NOTAS[2]; }).to('.r-olhos', { x: 0, y: 0, duration: .2 }).to('.r-olhos', { scaleY: .1, transformOrigin: '50% 50%', duration: .08, yoyo: true, repeat: 3, repeatDelay: .5 }).to({}, { duration: 1.2 }).add(() => { n.fila = 1; contar(); });
      pronto();
    };

    const comecar = () => { tl?.kill(); gsap.killTweensOf([mao, doc]); gsap.set(doc, { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1 }); gsap.set('.r-olhos', { x: 0, y: 0, scaleY: 1 }); gsap.set(mao, { opacity: 0, x: mesa.clientWidth * .3, y: mesa.clientHeight * .8 }); limpar(); robo ? comRobo() : aMao(); };
    botao.addEventListener('click', () => { trocar(); if (!robo) n = { fila: 6, feito: 0, ter: 0 }; else { n.ter = 0; n.feito = 0; n.fila = Math.max(9, n.fila); } i = 0; contar(); comecar(); });
    new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (!tl && visivel) comecar(); else if (tl) visivel ? tl.play() : tl.pause(); }, { threshold: .2 }).observe(mesa);
    let larg = innerWidth; addEventListener('resize', () => { if (innerWidth !== larg) { larg = innerWidth; if (tl) comecar(); } });
  }
}
