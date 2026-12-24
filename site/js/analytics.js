// Google Analytics 4: só carrega depois que o visitante aceita os cookies.
(function () {
  var ID = 'G-XPZJ0X25X0', CHAVE = 'sp-cookies';
  var ligado = false, caixa;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function ler() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }

  function ligar() {
    window['ga-disable-' + ID] = false;
    if (ligado) return;
    ligado = true;
    gtag('js', new Date());
    gtag('config', ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  function desligar() {
    window['ga-disable-' + ID] = true;
    document.cookie.split(';').forEach(function (c) {
      var nome = c.split('=')[0].trim();
      if (nome.indexOf('_ga') !== 0) return;
      ['', '; domain=.' + location.hostname.replace(/^www\./, '')].forEach(function (d) {
        document.cookie = nome + '=; Max-Age=0; path=/' + d;
      });
    });
  }

  function botao(texto, valor, fundo) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = texto;
    b.style.cssText = 'font:600 15px/1 inherit;font-family:inherit;padding:9px 18px;border-radius:8px;cursor:pointer;color:#fff;border:1px solid #1668fe;background:' + fundo;
    b.addEventListener('click', function () {
      gravar(valor);
      if (valor === 'sim') ligar(); else desligar();
      caixa.remove();
      caixa = null;
    });
    return b;
  }

  function perguntar() {
    if (caixa) return;
    caixa = document.createElement('div');
    caixa.setAttribute('role', 'region');
    caixa.setAttribute('aria-label', 'Aviso de cookies');
    var canto = window.innerWidth >= 821 ? 'right:16px;bottom:16px;width:340px;' : 'left:8px;right:8px;bottom:8px;';
    caixa.style.cssText = 'position:fixed;' + canto + 'z-index:30;padding:12px 14px;border-radius:12px;background:#050d22;color:#f3f6fd;border:1px solid #2a3b6b;box-shadow:0 10px 30px rgba(0,0,0,.4);font-size:14px;line-height:1.4;text-align:left';
    var p = document.createElement('p');
    p.style.cssText = 'margin:0 0 10px';
    p.textContent = 'Usamos cookies do Google Analytics para melhorar o site, só se você aceitar.';
    var mais = document.createElement('a');
    mais.href = '/politica-de-privacidade/';
    mais.textContent = ' Política de privacidade';
    mais.style.cssText = 'color:#8fb4ff;text-decoration:underline';
    p.appendChild(mais);
    var linha = document.createElement('div');
    linha.style.cssText = 'display:flex;gap:10px';
    linha.appendChild(botao('Aceitar', 'sim', '#1668fe'));
    linha.appendChild(botao('Recusar', 'nao', 'transparent'));
    caixa.appendChild(p);
    caixa.appendChild(linha);
    document.body.appendChild(caixa);
    // No celular fica embaixo; sobe só se for cobrir o botão principal.
    var botaoPrincipal = document.querySelector('.abertura .bt');
    if (window.innerWidth < 821 && botaoPrincipal && botaoPrincipal.getBoundingClientRect().bottom > caixa.getBoundingClientRect().top - 8) {
      caixa.style.top = '70px';
      caixa.style.bottom = 'auto';
    }
  }

  // Cliques no WhatsApp e no telefone.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !ligado || ler() !== 'sim') return;
    var h = a.getAttribute('href');
    var nome = h.indexOf('wa.me/') > -1 ? 'clique_whatsapp' : h.indexOf('tel:') === 0 ? 'clique_telefone' : null;
    if (nome) gtag('event', nome, { pagina: location.pathname, transport_type: 'beacon' });
  }, true);

  // Link no rodapé para mudar a escolha.
  var rodape = document.querySelector('footer');
  if (rodape) {
    var link = document.createElement('button');
    link.type = 'button';
    link.textContent = 'Preferências de cookies';
    link.style.cssText = 'display:block;margin:14px auto 0;background:none;border:0;padding:6px;cursor:pointer;color:inherit;font:inherit;font-size:14px;text-decoration:underline';
    link.addEventListener('click', perguntar);
    rodape.appendChild(link);
  }

  if (ler() === 'sim') ligar(); else if (ler() !== 'nao') perguntar();
})();
