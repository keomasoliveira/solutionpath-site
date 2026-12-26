// Efeitos do site: registro escrito ao vivo, onda de impacto, carimbo e os chamados que passam ao fundo.
window.digita = li => { const n = li.textContent.length; gsap.fromTo(li, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: Math.min(.5, n * .014), ease: `steps(${n})`, clearProps: 'clipPath' }); };
window.impacto = (tela, botao) => {
  const o = document.createElement('i'), a = tela.getBoundingClientRect(), b = botao.getBoundingClientRect(); o.className = 'onda'; o.setAttribute('aria-hidden', 'true');
  o.style.left = b.left + b.width / 2 - a.left + 'px'; o.style.top = Math.min(a.height, Math.max(0, b.top + b.height / 2 - a.top)) + 'px'; tela.append(o);
  gsap.fromTo(o, { scale: .1, opacity: 1 }, { scale: 3.4, opacity: 0, duration: .55, ease: 'power2.out', onComplete: () => o.remove() });
};
window.carimba = e => gsap.fromTo(e, { scale: 1.8, rotation: -6, opacity: 0, transformOrigin: '100% 50%' }, { scale: 1, rotation: 0, opacity: 1, duration: .2, ease: 'power3.in', clearProps: 'transform' });

// Os chamados da parede: em repouso, sobem devagar e nunca acabam; quando a causa é resolvida, voam na diagonal do símbolo SP.
window.chamados = (raiz, tela, m) => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap) return () => {};
  const cx = tela.getContext('2d'); let fs = [], L = 0, A = 0, roda = false;
  const ajusta = () => { const r = raiz.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5); L = r.width; A = r.height; tela.width = L * d; tela.height = A * d; cx.setTransform(d, 0, 0, d, 0, 0); };
  const nasce = (f, longe) => { f.w = 34 + Math.random() * 46; f.h = f.w * .42; f.x = Math.random() * (L + 300) - 300; f.y = longe ? Math.random() * A : A + Math.random() * 90; f.v = .12 + f.w / 260; f.a = .16 + Math.random() * .26; return f; };
  const pinta = () => {
    cx.clearRect(0, 0, L, A); const k = m.forca * 26;
    fs.forEach(f => { f.y -= f.v * (1 + k); f.x += f.v * k; if (f.y < -40 || f.x > L + 60) nasce(f);
      const c = f.h * .34; cx.globalAlpha = f.a;
      if (k > 1) { cx.strokeStyle = '#1668fe'; cx.lineWidth = f.h * .5; cx.globalAlpha = f.a * .7; cx.beginPath(); cx.moveTo(f.x, f.y + f.h); cx.lineTo(f.x - k * f.v * 5, f.y + f.h + k * f.v * 5); cx.stroke(); cx.globalAlpha = f.a; }
      cx.fillStyle = '#1b3a86'; cx.beginPath(); cx.moveTo(f.x, f.y); cx.lineTo(f.x + f.w - c, f.y); cx.lineTo(f.x + f.w, f.y + c); cx.lineTo(f.x + f.w, f.y + f.h); cx.lineTo(f.x + c, f.y + f.h); cx.lineTo(f.x, f.y + f.h - c); cx.fill();
      cx.fillStyle = '#7da9ff'; cx.fillRect(f.x + f.w * .16, f.y + f.h * .3, f.w * .46, 2); cx.fillRect(f.x + f.w * .16, f.y + f.h * .58, f.w * .28, 2); });
  };
  addEventListener('resize', () => { if (roda) ajusta(); });
  return on => { if (on === roda) return; roda = on; if (on) { ajusta(); if (!fs.length) fs = Array.from({ length: L < 821 ? 16 : 38 }, () => nasce({}, true)); gsap.ticker.add(pinta); } else gsap.ticker.remove(pinta); };
};
