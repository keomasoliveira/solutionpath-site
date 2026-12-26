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
}
