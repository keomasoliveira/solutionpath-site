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
  // guia da lentidão: três respostas apontam por onde começar
  const quem = document.getElementById('l-quem'), onde = document.getElementById('l-onde'), quando = document.getElementById('l-quando'), res = document.getElementById('l-saida');
  if (quem) {
    const ver = () => {
      const h = quando.value;
      res.textContent = quem.value === 'um' ? 'Comece pelo lugar, e não pelo sistema: teste o mesmo usuário em outro computador e em outra internet. Se ficar rápido, o problema é do computador ou da rede de lá.'
        : h === 'mudou' ? `Comece pela mudança: o que foi atualizado, ligado ou configurado naquela semana? Compare o tempo ${onde.value === 'uma' ? 'dessa tela' : 'do sistema'} antes e depois.`
        : h === 'hora' ? `Comece pelo relógio: veja o que roda nesse horário, como backup, relatório pesado ou importação. ${onde.value === 'uma' ? 'Depois, meça a consulta dessa tela fora do pico.' : 'Mudar o horário deles já é um teste.'}`
        : onde.value === 'uma' ? `Comece pela consulta dessa tela: ela pode buscar dados demais ou não ter o índice certo no banco.${h === 'aos' ? ' Como piora aos poucos, veja também quanto os dados cresceram.' : ''}`
        : h === 'aos' ? 'Comece pelos dados: tabelas que só crescem deixam tudo mais lento. Veja também se o disco e a memória estão perto do limite.'
        : 'Comece medindo o servidor e o banco no horário de pico: processador, memória, disco e as consultas mais demoradas. Só depois pense em trocar a máquina.';
    };
    [quem, onde, quando].forEach(e => e.addEventListener('change', ver)); ver();
  }
}
