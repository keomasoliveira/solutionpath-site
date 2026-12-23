// Cena 3D da home: a parede de chamados encerrados.
// Tudo é construído em código (modo procedural do img2threejs): gavetas, etiquetas, cartões e pessoas.
// site.js controla o objeto `estado`; esta cena só desenha o que ele diz.
import * as T from '../vendor/three.js';

const AZUL = '#1668FE', NAVY = '#050d22', PAPEL = '#dfe8fb';
const LARG = 2.1, ALT = 1.0;

// Chamados que se abrem: coluna, linha, número. Números da cena de referência, fictícios.
const CHAMADOS = [
  [15, 3, '41027', 'fechamento não bate'], [18, 5, '41362', 'pedido digitado 2 vezes'], [13, 6, '41689', 'cada um faz de um jeito'],
  [21, 2, '42014', 'cliente cobrou de novo'], [17, 8, '42350', 'planilha paralela v7'], [22, 7, '42677', 'só um sabe fazer'],
  [20, 10, '43002', 'nota com valor errado'], [14, 10, '43318', 'estoque não confere'], [24, 4, '43640', 'conferência na mão'],
  [12, 2, '43975', 'ninguém decide'],
];
const OUTROS = ['site não aparece', 'sistema travou', 'software sem uso', 'integração falhou', 'relatório atrasado', 'time sem tempo', 'tarefa manual', 'sistema antigo'];

function tela(w, h, desenhar) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  desenhar(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
const F = (peso, px, fam = 'Red Hat Display Variable') => `${peso} ${px}px "${fam}", sans-serif`;

function etiqueta(numero, assunto, situacao) {
  return tela(512, 208, (x, w, h) => {
    const encerrado = situacao === 'ENCERRADO';
    x.fillStyle = encerrado ? '#b9c6e2' : situacao === 'NÃO VOLTOU' ? '#ffffff' : AZUL;
    x.fillRect(0, 0, w, h);
    x.fillStyle = situacao === '↺ REABERTO' ? '#fff' : '#0a1b45';
    x.font = F(600, 27); x.fillText('#' + numero, 28, 46);
    x.font = F(800, 41); x.fillText(assunto, 28, 101, 456);
    x.font = F(900, 45); x.fillText(situacao, 28, 172);
  });
}

function painelSistema() {
  return tela(1200, 780, (x, w, h) => {
    x.fillStyle = '#f6f9ff'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#0a1b45'; x.fillRect(0, 0, 210, h);
    x.fillStyle = AZUL; x.fillRect(28, 34, 44, 44);
    x.fillStyle = '#fff'; x.font = F(700, 27);
    ['Início', 'Pedidos', 'Cadastro', 'Relatórios'].forEach((t, i) => {
      x.globalAlpha = i ? .6 : 1; x.fillText(t, 28, 150 + i * 58);
    });
    x.globalAlpha = 1;
    x.fillStyle = '#0a1b45'; x.font = F(900, 58); x.fillText('Tudo no mesmo lugar', 260, 98);
    ['Pedido × faturamento', 'Lançamentos', 'Contas a receber', 'Relatórios'].forEach((t, i) => {
      const y = 160 + i * 142;
      x.fillStyle = '#fff'; x.fillRect(260, y, 890, 118);
      x.strokeStyle = '#d3def5'; x.lineWidth = 2; x.strokeRect(260, y, 890, 118);
      x.fillStyle = '#0a1b45'; x.font = F(700, 36); x.fillText(t, 292, y + 72);
      x.fillStyle = AZUL; x.fillRect(950, y + 32, 170, 54);
      x.fillStyle = '#fff'; x.font = F(700, 28); x.textAlign = 'center'; x.fillText('Confere', 1035, y + 69); x.textAlign = 'left';
    });
  });
}
function painelCausa() {
  return tela(1200, 780, (x, w, h) => {
    x.fillStyle = AZUL; x.fillRect(0, 0, w, h);
    x.fillStyle = '#fff'; x.font = F(600, 44);
    CHAMADOS.slice(0, 6).forEach(([, , , t], i) => { x.globalAlpha = .82; x.fillText(t, 68 + (i % 2) * 560, 96 + (i >> 1) * 68); });
    x.globalAlpha = 1; x.fillRect(68, 278, 1064, 6);
    x.font = F(900, 158); x.fillText('É o sistema?', 56, 470); x.fillText('Ou o método?', 56, 650);
    x.globalAlpha = 1;
  });
}
function painelCodigo() {
  return tela(700, 780, (x, w, h) => {
    x.fillStyle = '#0f45bd'; x.fillRect(0, 0, w, h);
    x.font = '500 32px ui-monospace, Menlo, Consolas, monospace';
    [['quando o pedido fatura', '#fff'], ['  buscar lançamento', '#c3d6ff'], ['  comparar valores', '#c3d6ff'], ['', ''], ['se divergir', '#fff'], ['  corrigir na origem', '#c3d6ff'], ['  avisar responsável', '#c3d6ff'], ['', ''], ['registrar conferência', '#fff']]
      .forEach(([t, c], i) => { x.fillStyle = c || '#fff'; x.fillText(t, 54, 110 + i * 72); });
  });
}
function painelMetodo() {
  return tela(700, 780, (x, w, h) => {
    x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
    x.textAlign = 'center';
    [['Quem percebe', 90], ['Quem decide', 330], ['Quem resolve', 570]].forEach(([t, y], i) => {
      x.fillStyle = i === 1 ? AZUL : '#0a1b45'; x.fillRect(90, y, 520, 126);
      x.fillStyle = '#fff'; x.font = F(800, 50); x.fillText(t, 350, y + 80);
      if (i < 2) { x.fillStyle = AZUL; x.fillRect(344, y + 126, 12, 114); }
    });
  });
}
function brilho() {
  return tela(256, 256, (x) => {
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(60,130,255,1)'); g.addColorStop(.35, 'rgba(22,104,254,.42)'); g.addColorStop(1, 'rgba(22,104,254,0)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  });
}

export async function criarCena(canvas) {
  await Promise.all([600, 900].map(p => document.fonts.load(F(p, 40), 'Aç↺')));
  const movel = () => innerWidth / innerHeight < .9;
  const leve = innerWidth < 760;
  const r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio, leve ? 1.5 : 1.75));
  r.toneMapping = T.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.25;

  const cena = new T.Scene();
  cena.background = new T.Color(NAVY);
  cena.fog = new T.Fog(NAVY, 20, 62);
  const cam = new T.PerspectiveCamera(36, 1, .1, 120);

  cena.add(new T.HemisphereLight('#7fa6ff', '#04091a', .75));
  const sol = new T.DirectionalLight('#bcd0ff', 2.1); sol.position.set(-14, 20, 13); cena.add(sol);
  const raso = new T.DirectionalLight(AZUL, 2.6); raso.position.set(26, 5, 7); cena.add(raso);

  const COLS = leve ? 26 : 34, LINS = leve ? 16 : 20;
  const X0 = -((leve ? 21 : 25) - 6) * LARG / 2;
  const pos = (c, l) => [X0 + c * LARG - 9, .62 + l * (ALT + .08)];
  const abertos = new Map(CHAMADOS.map(([c, l], i) => [c + '_' + l, i]));

  // ---------- parede ----------
  const metal = new T.MeshStandardMaterial({ color: '#1b3266', metalness: .45, roughness: .42 });
  const puxador = new T.MeshStandardMaterial({ color: '#7d96c9', metalness: .8, roughness: .3 });
  const gFrente = new T.RoundedBoxGeometry(LARG - .07, ALT, .22, 2, .045);
  const gPux = new T.CapsuleGeometry(.035, .42, 3, 8).rotateZ(Math.PI / 2);
  const gEtq = new T.PlaneGeometry(1.12, .455);

  const fechadas = [];
  for (let l = 0; l < LINS; l++) for (let c = 0; c < COLS; c++) if (!abertos.has(c + '_' + l)) fechadas.push([c, l]);
  const o = new T.Object3D();
  const inst = (g, m, lista, dx, dy, dz) => {
    const k = new T.InstancedMesh(g, m, lista.length);
    lista.forEach(([c, l], i) => { const [x, y] = pos(c, l); o.position.set(x + dx, y + dy, dz); o.updateMatrix(); k.setMatrixAt(i, o.matrix); });
    return k;
  };
  const parede = new T.Group();
  parede.add(inst(gFrente, metal, fechadas, 0, 0, 0), inst(gPux, puxador, fechadas, .68, 0, .17));
  const VAR = OUTROS.length;
  for (let v = 0; v < VAR; v++) {
    const m = new T.MeshStandardMaterial({ map: etiqueta(String(41104 + v * 417), OUTROS[v], 'ENCERRADO'), roughness: .85 });
    parede.add(inst(gEtq, m, fechadas.filter(([c, l]) => (c * 3 + l * 5) % VAR === v), -.3, 0, .121));
  }
  const fundo = new T.Mesh(new T.PlaneGeometry(COLS * LARG + 4, LINS * 1.08 + 2), new T.MeshBasicMaterial({ color: '#02050f' }));
  fundo.position.set(X0 - 9 + COLS * LARG / 2, LINS * .54, -1.55); parede.add(fundo);
  cena.add(parede);

  // ---------- gavetas que voltam ----------
  const texBrilho = brilho();
  const luzDentro = new T.MeshBasicMaterial({ color: '#4d8dff', fog: false });
  const lado = new T.BoxGeometry(.05, .62, 1.7), piso = new T.BoxGeometry(LARG - .2, .04, 1.7), facho = new T.PlaneGeometry(LARG - .26, 1.6).rotateX(-Math.PI / 2);
  const gavetas = CHAMADOS.map(([c, l, n, assunto]) => {
    const [x, y] = pos(c, l), g = new T.Group(); g.position.set(x, y, 0);
    const frente = new T.Mesh(gFrente, metal), px = new T.Mesh(gPux, puxador); px.position.set(.68, 0, .17);
    const mats = ['ENCERRADO', '↺ REABERTO', 'NÃO VOLTOU'].map(s => etiqueta(n, assunto, s));
    const mEtq = new T.MeshStandardMaterial({ map: mats[0], roughness: .85 }), mAceso = new T.MeshBasicMaterial({ map: mats[1], toneMapped: false, fog: false });
    const etq = new T.Mesh(gEtq, mEtq); etq.position.set(-.3, 0, .121);
    const e = new T.Mesh(lado, metal), d = new T.Mesh(lado, metal), p = new T.Mesh(piso, metal), f = new T.Mesh(facho, luzDentro);
    e.position.set(-LARG / 2 + .12, -.08, -.9); d.position.set(LARG / 2 - .12, -.08, -.9); p.position.set(0, -.4, -.9); f.position.set(0, .05, -.92);
    g.add(frente, px, etq, e, d, p, f);
    const mB = new T.MeshBasicMaterial({ map: texBrilho, blending: T.AdditiveBlending, transparent: true, depthWrite: false, fog: false, opacity: 0 });
    const halo = new T.Mesh(new T.PlaneGeometry(6.2, 4.6), mB); halo.position.set(x, y + .35, .16);
    cena.add(g, halo);
    return { g, f, halo: mB, etq, mEtq, mAceso, mats, x, y, atual: 0 };
  });
  const luzes = [0, 1, 4, 5].map(i => { const p = new T.PointLight('#3f82ff', 0, 9, 1.6); p.position.set(gavetas[i].x, gavetas[i].y + .9, 1.9); cena.add(p); return [i, p]; });

  // ---------- chão ----------
  const chao = new T.Mesh(new T.PlaneGeometry(130, 60).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ color: '#0a1738', metalness: .55, roughness: .38 }));
  chao.position.set(0, .06, 28); cena.add(chao);
  const mReflexo = new T.MeshBasicMaterial({ map: texBrilho, blending: T.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 });
  const reflexo = new T.Mesh(new T.PlaneGeometry(34, 15).rotateX(-Math.PI / 2), mReflexo);
  reflexo.position.set(9, .08, 5); cena.add(reflexo);

  // ---------- pessoas (escala humana: a gaveta tem 1 m) ----------
  const roupa = new T.MeshStandardMaterial({ color: '#060b1a', roughness: .75 }), pele = new T.MeshStandardMaterial({ color: '#6d5247', roughness: .8 }), cabelo = new T.MeshStandardMaterial({ color: '#0b0d14', roughness: .9 });
  function pessoa(x, z, giro, alt = 1) {
    const g = new T.Group(), add = (geo, m, px, py, pz, rz = 0, sx = 1, sz = 1) => { const k = new T.Mesh(geo, m); k.position.set(px, py, pz); k.rotation.z = rz; k.scale.set(sx, 1, sz); g.add(k); };
    const perna = new T.CylinderGeometry(.095, .062, .86, 12), braco = new T.CapsuleGeometry(.05, .5, 4, 10);
    add(perna, roupa, -.1, .43, 0, -.03); add(perna, roupa, .1, .43, 0, .03);
    add(new T.BoxGeometry(.11, .07, .26), cabelo, -.115, .035, .04); add(new T.BoxGeometry(.11, .07, .26), cabelo, .115, .035, .04);
    add(new T.CylinderGeometry(.225, .17, .6, 18), roupa, 0, 1.13, 0, 0, 1, .6);
    add(new T.SphereGeometry(.225, 18, 10), roupa, 0, 1.42, 0, 0, 1, .6);
    add(braco, roupa, -.265, 1.14, 0, -.1); add(braco, roupa, .265, 1.14, 0, .1);
    add(new T.CylinderGeometry(.052, .06, .14, 10), pele, 0, 1.56, 0);
    add(new T.SphereGeometry(.112, 18, 14), pele, 0, 1.7, .012, 0, .92, 1);
    add(new T.SphereGeometry(.119, 18, 14), cabelo, 0, 1.725, -.016, 0, .95, 1);
    g.position.set(x, .06, z); g.rotation.y = giro; g.scale.setScalar(alt); cena.add(g); return g;
  }
  const sozinho = pessoa(8.4, 5.4, Math.PI - .35, 1.05);
  const time = [pessoa(0, 4.6, Math.PI + .3, 1.02), pessoa(0, 5.2, Math.PI - .1, .96), pessoa(0, 4.5, Math.PI - .4, 1.06)];

  // ---------- cartões que viram um só ----------
  const lugar = new T.Vector3();
  const gCart = new T.BoxGeometry(1.7, .7, .03);
  const cartoes = CHAMADOS.map(([, , n], i) => {
    const m = new T.MeshBasicMaterial({ map: gavetas[i].mats[1], fog: false, toneMapped: false }), b = new T.MeshBasicMaterial({ color: AZUL, fog: false });
    const k = new T.Mesh(gCart, [b, b, b, b, m, m]); k.visible = false; cena.add(k); return k;
  });
  const placa = (w, h, f, v) => {
    const g = new T.Group(), b = new T.MeshBasicMaterial({ color: '#0d2f7d', fog: false });
    const A = new T.Mesh(new T.BoxGeometry(w, h, .09), b), fr = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: f, fog: false, toneMapped: false }));
    fr.position.z = .05; g.add(A, fr);
    if (v) { const tr = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: v, fog: false, toneMapped: false })); tr.position.z = -.05; tr.rotation.y = Math.PI; g.add(tr); }
    g.visible = false; cena.add(g); return g;
  };
  const central = placa(6, 3.9, painelCausa(), painelSistema());
  const esq = placa(3.05, 3.4, painelCodigo()), dir = placa(3.05, 3.4, painelMetodo());
  const mAura = new T.MeshBasicMaterial({ map: texBrilho, blending: T.AdditiveBlending, transparent: true, depthWrite: false, fog: false, opacity: 0 });
  const aura = new T.Mesh(new T.PlaneGeometry(17, 12), mAura); cena.add(aura);

  // ---------- estado e desenho ----------
  const estado = { abrir: CHAMADOS.map(() => 0), historia: 0, juntar: 0, virar: 0, paineis: 0, recolher: 0, time: 0, fechado: 0, mx: 0, my: 0, deriva: 0 };
  const { lerp, clamp, smoothstep } = T.MathUtils;
  const olho = new T.Vector3(), alvo = new T.Vector3(), a = new T.Vector3();
  let W = 0, H = 0;

  function medir() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
  }
  function desenhar() {
    const e = estado, m = movel(), h = e.historia;
    // câmera: oblíqua e baixa na abertura, frontal na história
    if (m) { olho.set(lerp(3, 7, h), lerp(2, 6.6, h), lerp(19, 24, h)); alvo.set(lerp(9.5, 7, h), lerp(5.3, 4.2, h), 0); }
    else { olho.set(lerp(-6.5, 5, h), lerp(1.7, 5.6, h), lerp(15.5, 21, h)); alvo.set(lerp(5.4, 5, h), lerp(5.3, 5.2, h), 0); }
    if (m) alvo.y -= 5.6 * e.time;
    olho.x += e.mx * .5 + e.deriva * 2.5; olho.y -= e.my * .25; olho.z += e.time * (m ? 0 : 1);
    cam.position.copy(olho); cam.lookAt(alvo);

    lugar.set(m ? 7 : 8.7, m ? 8 : 5.9, 6);
    let soma = 0;
    gavetas.forEach((g, i) => {
      const fechar = smoothstep(e.fechado, i * .07, i * .07 + .3), z = e.abrir[i] * (1 - fechar);
      soma += z;
      g.g.position.z = z * (1.05 + (i % 3) * .22);
      g.f.visible = z > .01; g.halo.opacity = z * .85;
      const s = fechar > .5 ? 2 : e.abrir[i] > .15 ? 1 : 0;
      if (s !== g.atual) { g.atual = s; g.etq.material = s ? g.mAceso : g.mEtq; if (s) g.mAceso.map = g.mats[s]; }
    });
    soma /= gavetas.length;
    luzes.forEach(([i, p]) => { p.intensity = 26 * e.abrir[i] * (1 - e.fechado); });
    mReflexo.opacity = .34 * soma + .1 + .4 * e.fechado;
    sol.intensity = 2.1 + 2.6 * e.fechado;

    const esc = m ? .62 : 1, some = 1 - e.recolher;
    cartoes.forEach((k, i) => {
      const t = clamp((e.juntar - i * .045) / .5, 0, 1), s = t * t * (3 - 2 * t);
      k.visible = t > .001 && e.juntar < .995;
      const g = gavetas[i];
      a.set(g.x, g.y + .3 + Math.sin(s * Math.PI) * 1.5, .9);
      k.position.lerpVectors(a, lugar, s); k.position.z += (i - 5) * .035 * s;
      k.rotation.set(Math.sin(s * Math.PI) * .5, Math.sin(s * Math.PI) * (i % 2 ? .9 : -.9), (i % 2 ? 1 : -1) * .12 * Math.sin(s * Math.PI));
      k.scale.setScalar(lerp(.8, 1.7 * esc, s));
    });
    const c = smoothstep(e.juntar, .86, 1);
    central.visible = c > 0 && some > .01;
    central.position.copy(lugar); central.position.z += .3; central.scale.setScalar(Math.max(.001, lerp(.55, .92, c) * esc * some));
    central.rotation.y = e.virar * Math.PI + (m ? 0 : -.1) * (1 - Math.abs(e.virar * 2 - 1)) - (m ? 0 : .12);
    [[esq, -1], [dir, 1]].forEach(([p, s]) => {
      const q = e.paineis * some; p.visible = q > .01;
      p.position.copy(lugar);
      if (m) { p.position.x += s * 1.08; p.position.y += -2.55 * q; p.position.z += -.2; p.scale.setScalar(Math.max(.001, .56 * q)); p.rotation.y = 0; }
      else { p.position.x += (s > 0 ? 2.55 : -2.7) * q; p.position.y += (s > 0 ? -1.75 : 1.75) * q; p.position.z += (s > 0 ? .9 : -.9) * q; p.scale.setScalar(Math.max(.001, .74 * q)); p.rotation.y = -.18; }
    });
    aura.position.copy(lugar); aura.position.z -= 1.2; aura.scale.setScalar(esc); mAura.opacity = .75 * c * some;

    sozinho.visible = h < .5;
    time.forEach((p, i) => {
      p.visible = e.time > .001;
      const cx = m ? 7 : 9.6, t = clamp(e.time * 1.35 - i * .17, 0, 1), s = 1 - (1 - t) ** 3;
      p.position.x = cx + (i - 1) * 1.35 + (1 - s) * 13; p.position.z = 2.3 + (i % 2) * .5;
      p.position.y = .06 + Math.abs(Math.sin(s * 22)) * .035 * (1 - s);
    });
    r.render(cena, cam);
  }
  medir();
  return { aliviar() { r.setPixelRatio(1); medir(); }, estado, desenhar, medir };
}
