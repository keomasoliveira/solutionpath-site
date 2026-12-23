// Testes e calculadora dos guias. Tudo roda no navegador; nada é enviado.
{
  // quadro de tarefas: na bagunça, quatro pessoas disputam as tarefas; organizado, o trabalho anda até o fim
  const k = document.querySelector('.kanban');
  if (k) {
    const b = k.querySelector('button'), p = k.querySelector('.k-pe p'), area = k.querySelector('.k-area');
    const itens = [...k.querySelectorAll('li')], conta = [...k.querySelectorAll('.k-cab em')];
    const mao = q => k.querySelector(`[data-q="${q}"]`), item = t => itens.find(i => i.firstChild.textContent === t);
    const viva = window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const FALA = ['A única tarefa pronta é ter criado o quadro.', 'Mesma ferramenta. Agora cada tarefa tem dono e data.', 'Tudo pronto. E desta vez é verdade.'];
    const rotulo = on => { k.dataset.ordem = on ? '1' : '0'; b.setAttribute('aria-pressed', on); b.textContent = on ? 'Bagunçar de novo' : 'Organizar o quadro'; p.textContent = FALA[+on]; };
    const contar = cs => cs.forEach((c, i) => conta[i].textContent = c.length);
    const inicial = on => { const c = [[], [], [], []]; itens.forEach(i => { if (!on) c[i.dataset.c].push(i); else if (i.dataset.c2) c[i.dataset.c2].push(i); }); return c; };
    let cols = inicial(false), tl, passo = 0, visivel = false;
    contar(cols);

    if (!viva) b.addEventListener('click', () => { const on = k.dataset.ordem === '0'; rotulo(on); contar(inicial(on)); });
    else {
      k.classList.add('viva');
      const torto = i => k.dataset.ordem === '1' ? 0 : parseFloat(i.style.getPropertyValue('--g'));
      const med = () => { const L = (area.clientWidth + 8) / 4, H = (area.clientHeight - 8) / 6; return { L, H, x: c => c * L, y: l => l * H }; };
      const arrumar = (t, em, fora, d = .55) => { // cada tarefa procura o seu lugar; as vizinhas sentem o tranco
        const m = med();
        cols.forEach((c, ci) => c.forEach((i, l) => i !== fora && t.to(i, { x: m.x(ci), y: m.y(l), rotation: torto(i), zIndex: l + 1, duration: d, ease: k.dataset.ordem === '1' ? 'power3.out' : 'back.out(2.2)' }, em + l * .025)));
      };
      const fixar = () => { const m = med(); cols.forEach((c, ci) => c.forEach((i, l) => gsap.set(i, { x: m.x(ci), y: m.y(l), rotation: torto(i), zIndex: l + 1, opacity: 1, scale: 1 }))); };

      const mover = ([quem, nome, col, topo, fala], depois) => {
        const m = med(), i = item(nome), e = mao(quem), s = e.querySelector('span'), ordem = k.dataset.ordem === '1';
        const de = cols.findIndex(c => c.includes(i)), l0 = cols[de].indexOf(i);
        cols[de].splice(l0, 1); if (topo) cols[col].unshift(i); else cols[col].push(i);
        const l1 = cols[col].indexOf(i), px = m.L * .5, py = m.H * .5, r = ordem ? .8 : 1;
        tl = gsap.timeline({ onComplete: depois });
        s.textContent = quem;
        const lado = de > 1 || col > 1;
        e.classList.toggle('esq', lado);
        if (+gsap.getProperty(e, 'opacity') < .1) gsap.set(e, { x: m.x(de) + px + (lado ? 60 : -40), y: m.H * 6 });
        tl.to(e, { opacity: 1, duration: .15 }, 0)
          .to(e, { x: m.x(de) + px, y: m.y(l0) + py, duration: .42 * r, ease: 'power2.inOut' }, 0)
          .add(() => { i.classList.add('pega'); s.textContent = fala; }, '>')
          .to(i, { scale: 1.09, rotation: ordem ? 0 : col > de ? 7 : -7, zIndex: 60, duration: .14, ease: 'power2.out' }, '>')
          .addLabel('leva');
        const arco = Math.min(m.y(l0), m.y(l1)) - m.H * .35, dur = .55 * r;
        [[i, 0, 0], [e, px, py]].forEach(([o, dx, dy]) => {
          tl.to(o, { x: m.x(col) + dx, duration: dur, ease: 'power2.inOut' }, 'leva')
            .to(o, { y: arco + dy, duration: dur / 2, ease: 'power1.out' }, 'leva').to(o, { y: m.y(l1) + dy, duration: dur / 2, ease: 'power2.in' }, 'leva+=' + dur / 2);
        });
        arrumar(tl, 'leva+=' + (dur * .45), i);
        tl.addLabel('solta', 'leva+=' + dur)
          .add(() => { i.classList.remove('pega'); i.classList.toggle('feito', ordem && col === 3); contar(cols); }, 'solta')
          .to(i, { scale: 1, rotation: torto(i), duration: .45, ease: ordem ? 'power3.out' : 'elastic.out(1,.45)' }, 'solta').set(i, { zIndex: l1 + 1 }, 'solta+=.1');
        if (quem === 'Chefe') tl.to('.k-tela', { y: 7, duration: .06 }, 'solta').to('.k-tela', { y: -4, duration: .08 }, 'solta+=.06').to('.k-tela', { y: 0, duration: .16 }, 'solta+=.14'); // a mesa treme
        tl.to(e, { x: '+=26', y: '+=20', duration: .3, ease: 'power2.out' }, 'solta+=.4').to(e, { opacity: 0, duration: .2 }, 'solta+=' + (ordem ? .45 : .75));
        if (!visivel) tl.pause();
      };
      // a bagunça nunca termina; a ordem termina com tudo pronto
      const BAGUNCA = [['Chefe', 'URGENTE!!', 0, 1, 'Isso primeiro!'], ['Caio', 'Relatório', 3, 0, 'Pronto!'], ['Ana', 'Relatório', 1, 0, 'Pronto nada.'], ['Chefe', 'Urgente de verdade', 1, 1, 'Não, isso aqui!'],
        ['Bia', 'Teste', 2, 0, 'Quase…'], ['Caio', 'Relatório', 2, 0, 'Agora vai.'], ['Bia', 'Teste', 1, 0, 'Voltou.'], ['Chefe', 'Melhorias', 0, 1, 'E isso?']];
      const ORDEM = [['Ana', 'Cadastro', 3, 0, 'Conferido.'], ['Caio', 'Relatório', 2, 0, 'Pode conferir.'], ['Bia', 'Tela nova', 1, 0, 'Comecei.'], ['Ana', 'Relatório', 3, 0, 'Conferido.'], ['Ana', 'Integração', 2, 0, 'Pode conferir.'],
        ['Caio', 'Homologar', 1, 0, 'Comecei.'], ['Bia', 'Integração', 3, 0, 'Conferido.'], ['Bia', 'Tela nova', 2, 0, 'Pode conferir.'], ['Caio', 'Tela nova', 3, 0, 'Conferido.'], ['Caio', 'Homologar', 2, 0, 'Pode conferir.'], ['Ana', 'Homologar', 3, 0, 'Acabou!']];
      const seguir = () => {
        const on = k.dataset.ordem === '1', roteiro = on ? ORDEM : BAGUNCA;
        if (on && passo === roteiro.length) { p.textContent = FALA[2]; tl = gsap.timeline().to(cols[3], { y: '-=9', duration: .16, stagger: .05, yoyo: true, repeat: 1, ease: 'power2.out' }); return; }
        mover(roteiro[passo++ % roteiro.length], seguir);
      };
      const largar = () => { tl?.kill(); itens.forEach(i => { gsap.killTweensOf(i); i.classList.remove('pega', 'feito'); }); gsap.set('.k-tela', { y: 0 }); gsap.killTweensOf('.mao'); gsap.set('.mao', { opacity: 0 }); passo = 0; };

      const chuva = () => { // as tarefas caem no quadro uma atrás da outra
        largar(); cols = inicial(false); fixar(); contar([[], [], [], []]);
        const m = med(), fila = [...itens].sort((a, z) => cols[a.dataset.c].indexOf(a) - cols[z.dataset.c].indexOf(z)).reverse(), cont = [0, 0, 0, 0];
        tl = gsap.timeline({ onComplete: seguir });
        fila.forEach((i, n) => tl.from(i, { y: -m.H * 2.4, rotation: n % 2 ? 24 : -22, duration: .42, ease: 'power2.in' }, n * .075)
          .add(() => { conta[i.dataset.c].textContent = ++cont[i.dataset.c]; }, n * .075 + .42).fromTo(i, { scaleY: .86 }, { scaleY: 1, duration: .4, ease: 'elastic.out(1,.4)' }, n * .075 + .42));
        if (!visivel) tl.pause();
      };
      const organizar = () => { // o que ninguém defende cai do quadro; o que fica ganha dono e data
        largar(); cols = inicial(true);
        const m = med(), fora = itens.filter(i => !i.dataset.c2);
        tl = gsap.timeline({ onComplete: seguir });
        fora.forEach((i, n) => tl.to(i, { rotation: n % 2 ? 7 : -7, duration: .12, ease: 'power2.out' }, n * .045).to(i, { y: m.H * 7.5, x: '+=' + (n % 2 ? 34 : -34), rotation: n % 2 ? 58 : -52, duration: .62, ease: 'power2.in' }, n * .045 + .1).set(i, { opacity: 0 }));
        tl.add(() => { contar(cols); }, .7); arrumar(tl, .72, null, .6); tl.to({}, { duration: .5 });
      };
      b.addEventListener('click', () => { const on = k.dataset.ordem === '0'; rotulo(on); on ? organizar() : chuva(); });
      new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (!tl && visivel) chuva(); else if (tl) visivel ? tl.play() : tl.pause(); }, { threshold: .25 }).observe(area);
      let larg = innerWidth;
      addEventListener('resize', () => { if (innerWidth === larg) return; larg = innerWidth; const on = k.dataset.ordem === '1'; largar(); if (on) { cols = inicial(true); fixar(); contar(cols); seguir(); } else chuva(); });
      cols = inicial(false); fixar();
    }
  }
  document.querySelectorAll('.teste').forEach(t => {
    const faixas = t.dataset.faixas.split(';').map(f => f.split('|')), saida = t.querySelector('.saida'), itens = [...t.querySelectorAll('input')];
    const ver = () => { const n = itens.filter(i => i.checked).length; saida.textContent = n ? faixas.filter(f => n >= +f[0]).pop()[1] : 'Marque os itens para ver a orientação.'; };
    t.addEventListener('change', ver); ver();
  });
  const f = document.getElementById('fechados'), v = document.getElementById('voltaram'), s = document.getElementById('taxa');
  if (f) {
    const conta = () => {
      const a = +f.value, b = +v.value;
      if (!(a > 0) || b < 0) s.textContent = 'Informe quantos chamados foram fechados.';
      else if (b > a) s.textContent = 'O número que voltou não pode ser maior que o de fechados.';
      else s.textContent = `Taxa de reincidência: ${(b / a * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%. ${b ? `${b.toLocaleString('pt-BR')} atendimentos foram feitos de novo pelo mesmo motivo.` : 'Nenhum chamado voltou neste período.'}`;
    };
    f.addEventListener('input', conta); v.addEventListener('input', conta); conta();
  }
}
