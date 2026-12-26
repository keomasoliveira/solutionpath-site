// Testes e calculadora dos guias. Tudo roda no navegador; nada é enviado.
{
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
  // guia do estoque: o lado da diferença mostra onde procurar
  const sis = document.getElementById('est-sis'), pra = document.getElementById('est-pra'), dif = document.getElementById('est-saida');
  if (sis) {
    const ver = () => {
      if (sis.value === '' || pra.value === '' || +sis.value < 0 || +pra.value < 0) { dif.textContent = 'Preencha os dois números.'; return; }
      const d = +sis.value - +pra.value, n = Math.abs(d).toLocaleString('pt-BR');
      dif.textContent = d > 0 ? `${d === 1 ? 'Falta' : 'Faltam'} ${n} na prateleira. Procure uma saída que ninguém registrou: venda sem baixa, perda, quebra ou furto. Ou uma entrada lançada a mais.`
        : d < 0 ? `${d === -1 ? 'Sobra' : 'Sobram'} ${n} na prateleira. Procure uma entrada que ninguém registrou: devolução, troca ou transferência. Ou uma saída lançada a mais.`
        : 'Bateu. Se outros produtos dão diferença, repita com eles.';
    };
    sis.addEventListener('input', ver); pra.addEventListener('input', ver); ver();
  }
}
