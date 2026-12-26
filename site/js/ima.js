// Botão isolado: os chamados vêm de todos os lados e são puxados para dentro dele.
{
  const sec = document.querySelector('.puxa'), botao = sec?.querySelector('.bt');
  if (sec && botao && window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const tela = document.createElement('canvas'), cx = tela.getContext('2d'); tela.className = 'ima'; tela.setAttribute('aria-hidden', 'true'); sec.prepend(tela);
    const NOMES = ['sistema lento', 'estoque', 'de novo', '↺ REABERTA', 'planilha', 'digitar tudo', 'nota errada', 'urgente', 'travou', 'quem sabe usar?', 'relatório', 'pedido 318'];
    let fs = [], luz = [], L = 0, A = 0, alvo = { x: 0, y: 0 }, roda = false, falta = 0, forte = false, vez = 0, ultimo = 0, aneis = [];
    const mede = () => { const r = sec.getBoundingClientRect(), b = botao.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); L = r.width; A = r.height; if (tela.width !== Math.round(L * d) || tela.height !== Math.round(A * d)) { tela.width = Math.round(L * d); tela.height = Math.round(A * d); } cx.setTransform(d, 0, 0, d, 0, 0); alvo = { x: b.left - r.left + b.width / 2, y: b.top - r.top + b.height / 2 }; };
    const solta = t => {
      const a = Math.random() * Math.PI * 2, R = .62 + Math.random() * .2, x = alvo.x + Math.cos(a) * L * R * .86, y = alvo.y + Math.sin(a) * A * R, dx = alvo.x - x, dy = alvo.y - y, c = (Math.random() - .5) * .55;
      fs.push({ t, x, y, mx: x + dx * .5 - dy * c, my: y + dy * .5 + dx * c, g: (Math.random() - .5) * 1.1, p: 0, d: 2 + Math.random() * 1.2 }); if (fs.length > 70) fs.shift();
    };
    // o botão acusa cada chegada, sem virar pisca-pisca
    const chegou = agora => { if (agora - ultimo < .16) return; ultimo = agora; gsap.fromTo(botao, { scale: 1.05 }, { scale: 1, duration: .24, ease: 'power2.out', overwrite: true, clearProps: 'transform' }); aneis.push(0); };
    const pinta = (agora, dt) => {
      const s = Math.min(.05, dt / 1000); cx.clearRect(0, 0, L, A); falta -= s; if (falta <= 0) { solta(NOMES[vez++ % NOMES.length]); falta = (forte ? .05 : .11) * (L < 821 ? 1.7 : 1); }
      // rastros de luz: todos apontam para o botão
      const quer = (forte ? 150 : 90) * (L < 821 ? .5 : 1); while (luz.length < quer) { const a = Math.random() * Math.PI * 2, R = Math.max(L * .6, A * .75); luz.push({ a, r: R * (.35 + Math.random() * .65), v: .5 + Math.random() * .7, n: 0 }); }
      cx.lineCap = 'round'; cx.lineWidth = 2; luz = luz.filter(l => { l.n += s; l.r -= (90 + 26000 / (l.r + 70)) * l.v * s * (forte ? 2.4 : 1); if (l.r < 70) return false; const c = Math.cos(l.a), z = Math.sin(l.a) * .82, t = 16 + 5200 / (l.r + 90); cx.globalAlpha = Math.min(.75, l.n * 1.6); cx.strokeStyle = '#fff'; cx.beginPath(); cx.moveTo(alvo.x + c * l.r, alvo.y + z * l.r); cx.lineTo(alvo.x + c * (l.r + t), alvo.y + z * (l.r + t)); cx.stroke(); return true; });
      // onda que sai do botão quando ele recebe um chamado
      aneis = aneis.filter(n => n < 1).map(n => n + s * 1.5).slice(-4); const bw = botao.offsetWidth, bh = botao.offsetHeight; aneis.forEach(n => { const g = n * 58; cx.globalAlpha = Math.max(0, .5 * (1 - n)); cx.strokeStyle = '#1668fe'; cx.lineWidth = 3; cx.strokeRect(alvo.x - bw / 2 - g, alvo.y - bh / 2 - g, bw + g * 2, bh + g * 2); });
      cx.font = '800 16px "Red Hat Display Variable",sans-serif'; cx.textBaseline = 'middle';
      fs = fs.filter(f => {
        f.p += s / f.d * (forte ? 1.7 : 1); if (f.p >= 1) { chegou(agora); return false; }
        const e = Math.pow(f.p, 1.6), i = 1 - e, x = i * i * f.x + 2 * i * e * f.mx + e * e * alvo.x, y = i * i * f.y + 2 * i * e * f.my + e * e * alvo.y, k = 1 - Math.max(0, e - .45) / .55 * .72, w = cx.measureText(f.t).width + 36, h = 36, c = 10;
        cx.save(); cx.translate(x, y); cx.rotate(f.g * (1 - e)); cx.scale(k, k); cx.globalAlpha = Math.min(1, f.p * 7) * (.8 + e * .2);
        cx.beginPath(); cx.moveTo(-w / 2, -h / 2); cx.lineTo(w / 2 - c, -h / 2); cx.lineTo(w / 2, -h / 2 + c); cx.lineTo(w / 2, h / 2); cx.lineTo(-w / 2 + c, h / 2); cx.lineTo(-w / 2, h / 2 - c); cx.closePath(); cx.fillStyle = '#1b3a86'; cx.fill(); cx.fillStyle = '#dbe5fb'; cx.fillText(f.t, -w / 2 + 18, 1); cx.restore(); return true;
      });
    };
    new IntersectionObserver(([e]) => { const v = e.isIntersecting; if (v === roda) return; roda = v; if (v) { mede(); gsap.ticker.add(pinta); } else gsap.ticker.remove(pinta); }, { threshold: .08 }).observe(sec);
    new ResizeObserver(() => { if (roda) mede(); }).observe(sec);
    [['pointerenter', true], ['pointerleave', false], ['focus', true], ['blur', false]].forEach(([n, v]) => botao.addEventListener(n, () => { forte = v; }));
  }
}
