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
}
