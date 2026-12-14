// ConneCK · interações da página
import { criarCena } from './cena.js';

const { gsap, ScrollTrigger, SplitText, Flip, CustomEase } = window;
gsap.registerPlugin(ScrollTrigger, SplitText, Flip, CustomEase);
ScrollTrigger.config({ ignoreMobileResize: true });
CustomEase.create('choque', 'M0,0 C0.12,0.9 0.2,1.08 0.32,1.02 0.46,0.96 0.6,1 1,1');

const raiz = document.documentElement;
const corpo = document.body;
const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ponteiroFino = matchMedia('(hover: hover) and (pointer: fine)').matches;
if (reduzido) corpo.classList.add('reduzido');
if (ponteiroFino && !reduzido) corpo.classList.add('tem-cursor');

const estado = { heroSaida: 0, jornada: 0, domos: 0, opacidade: 1, logoVisivel: reduzido ? 1 : 0, reduzido, mouse: { x: 0.25, y: 0.1, ativo: false } };

/* ---------- Raio 2D (deslocamento do ponto médio) ---------- */
function raio2D(x0, y0, x1, y1, desloc = 0.16, niveis = 6, rough = 0.56) {
  let pts = [[x0, y0], [x1, y1]];
  let amp = Math.hypot(x1 - x0, y1 - y0) * desloc;
  for (let n = 0; n < niveis; n++) {
    const novo = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1;
      const o = (Math.random() * 2 - 1) * amp;
      novo.push([(ax + bx) / 2 - dy / l * o, (ay + by) / 2 + dx / l * o], pts[i + 1]);
    }
    pts = novo; amp *= rough;
  }
  return pts;
}
const caminho = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
function comRamos(pts, quant, tam) {
  let d = caminho(pts);
  for (let k = 0; k < quant; k++) {
    const i = Math.floor(pts.length * (0.2 + Math.random() * 0.6));
    const [x, y] = pts[i], [nx, ny] = pts[Math.min(pts.length - 1, i + 4)];
    const ang = Math.atan2(ny - y, nx - x) + (Math.random() < 0.5 ? -1 : 1) * (0.5 + Math.random() * 0.6);
    const l = tam * (0.5 + Math.random() * 0.7);
    d += caminho(raio2D(x, y, x + Math.cos(ang) * l, y + Math.sin(ang) * l, 0.2, 4));
  }
  return d;
}
const comprimento = pts => pts.reduce((s, p, i) => i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0, 0);

/* ---------- Cena 3D ---------- */
const canvas = document.getElementById('cena');
let cena = null;
try { cena = criarCena(canvas, estado); } catch (e) { cena = null; }
if (!cena) corpo.classList.add('sem-webgl');

/* ---------- Mouse ---------- */
addEventListener('pointermove', e => {
  estado.mouse.x = (e.clientX / innerWidth) * 2 - 1;
  estado.mouse.y = -(e.clientY / innerHeight) * 2 + 1;
  estado.mouse.ativo = true;
}, { passive: true });
document.documentElement.addEventListener('pointerleave', () => { estado.mouse.ativo = false; });
addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') setTimeout(() => { estado.mouse.ativo = false; }, 700); });

/* ---------- Título do herói ---------- */
const titulo = document.querySelector('.heroi-titulo');
let divisao = null;
if (!reduzido) {
  divisao = new SplitText(titulo, { type: 'chars,words', charsClass: 'char' });
  gsap.set(divisao.chars, { yPercent: 115, opacity: 0, rotateX: -70, transformOrigin: '50% 100%' });
  gsap.set(['.rotulo-heroi', '.heroi-sub', '.heroi-acoes', '.heroi-dica', '.heroi-rolar', '.topo'], { autoAlpha: 0, y: 24 });
}
function entradaHeroi() {
  if (reduzido) return;
  const tl = gsap.timeline();
  tl.to('.topo', { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0)
    .to('.rotulo-heroi', { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0.05)
    .to(divisao.chars, { yPercent: 0, opacity: 1, rotateX: 0, duration: 0.9, ease: 'power4.out', stagger: 0.028 }, 0.1)
    .from(divisao.chars, { color: '#22d3ee', textShadow: '0 0 26px rgba(56,189,248,1)', duration: 1.1, ease: 'power2.out', stagger: 0.028, clearProps: 'color,textShadow' }, 0.1)
    .to('.heroi-sub', { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.55)
    .to('.heroi-acoes', { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.7)
    .to(['.heroi-dica', '.heroi-rolar'], { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.9);
}

/* ---------- Intro: o choque ---------- */
const intro = document.getElementById('intro');
const introLogo = intro.querySelector('.intro-logo');
const introImg = introLogo.querySelector('img');
const svgRaio = document.getElementById('intro-raio');
const svgFaiscas = document.getElementById('intro-faiscas');
let faiscaAtiva = false, faiscaUlt = 0;
const faiscaTick = (t) => { if (!faiscaAtiva || t - faiscaUlt < 0.07) return; faiscaUlt = t; faiscas(Math.random()); };

function faiscas(forca = 1) {
  let d = '';
  const n = 12;
  for (let i = 0; i < n; i++) {
    if (Math.random() > 0.55 + forca * 0.4) continue;
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.3;
    const r0 = 118 + Math.random() * 12, r1 = r0 + 40 + Math.random() * 46 * forca;
    d += caminho(raio2D(Math.cos(a) * r0, Math.sin(a) * r0, Math.cos(a) * r1, Math.sin(a) * r1, 0.28, 4));
  }
  svgFaiscas.innerHTML = `<path d="${d}" stroke="rgba(56,189,248,.5)" stroke-width="9"/><path d="${d}" stroke="#0784d6" stroke-width="2.6"/><path d="${d}" stroke="#e9fbff" stroke-width="1"/>`;
}

let introEncerrada = false;
function encerrarIntro(rapido) {
  if (introEncerrada) return;
  introEncerrada = true;
  pararEscuta();
  faiscaAtiva = false; gsap.ticker.remove(faiscaTick);
  svgFaiscas.innerHTML = '';
  const fim = () => { intro.style.display = 'none'; };
  estado.coberto = false;
  if (cena) {
    cena.acordar();
    const alvo = cena.logoRect();
    const atual = introLogo.getBoundingClientRect();
    const escala = alvo.h / atual.h;
    const dx = alvo.x + alvo.w / 2 - (atual.x + atual.w / 2);
    const dy = alvo.y + alvo.h / 2 - (atual.y + atual.h / 2);
    const tl = gsap.timeline({ onComplete: fim });
    intro.classList.add('fora');
    tl.to(introLogo, { x: dx, y: dy, scale: escala * gsap.getProperty(introLogo, 'scale'), duration: rapido ? 0.01 : 0.5, ease: 'power3.inOut' }, 0)
      .to(['.intro-fundo', '.intro-legenda', '.intro-pular', '.intro-flash', svgRaio], { autoAlpha: 0, duration: rapido ? 0.2 : 0.4, ease: 'power2.inOut' }, 0)
      .add(() => { estado.logoVisivel = 1; cena.choque(); entradaHeroi(); }, rapido ? 0.02 : 0.45)
      .to(introImg, { autoAlpha: 0, duration: 0.2 }, rapido ? 0.03 : 0.47);
  } else {
    gsap.timeline({ onComplete: fim })
      .to(intro, { autoAlpha: 0, duration: rapido ? 0.2 : 0.6 })
      .add(entradaHeroi, 0.1);
  }
}

function rodarIntro() {
  const w = innerWidth, h = innerHeight;
  svgRaio.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const pts = raio2D(w * (0.5 + (Math.random() - 0.5) * 0.25), -20, w * 0.5, h * 0.3, 0.14, 7);
  const d = comRamos(pts, 3, h * 0.12);
  const len = comprimento(pts) * 1.6;
  const [halo, nucleo] = svgRaio.querySelectorAll('path');
  halo.setAttribute('d', d); nucleo.setAttribute('d', d);
  gsap.set([halo, nucleo], { strokeDasharray: len, strokeDashoffset: len });
  gsap.set(introLogo, { scale: 0.35, autoAlpha: 0 });
  const legenda = intro.querySelector('.intro-legenda span');

  const tl = gsap.timeline({ delay: 0.05, onComplete: () => encerrarIntro(false) });
  tl.to([halo, nucleo], { strokeDashoffset: 0, duration: 0.2, ease: 'power3.in' })
    .to('.intro-flash', { opacity: 1, duration: 0.04 })
    .set(introLogo, { autoAlpha: 1 })
    .add(() => { faiscas(1); faiscaAtiva = true; gsap.ticker.add(faiscaTick); })
    .to('.intro-flash', { opacity: 0, duration: 0.35, ease: 'power2.out' })
    .to(svgRaio, { opacity: 0, duration: 0.25 }, '<')
    .to(introLogo, { scale: 1, duration: 0.6, ease: 'elastic.out(1,0.45)' }, '<')
    .to(introLogo, { keyframes: { x: [-14, 12, -9, 7, -4, 2, 0], rotation: [-3, 2.5, -2, 1.2, -0.6, 0, 0] }, duration: 0.4, ease: 'none' }, '<')
    .from(legenda, { autoAlpha: 0, y: 12, duration: 0.3 }, '<0.1')
    .to({}, { duration: 0.15 });
  introTl = tl;
}

// Qualquer gesto encerra a abertura na hora (sem impedir a rolagem)
let introTl = null;
const GESTOS = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
function interromper() {
  if (introEncerrada) return;
  if (introTl) introTl.kill();
  gsap.set('.intro-flash', { opacity: 0 });
  gsap.set(introLogo, { autoAlpha: 1, scale: 1, x: 0, rotation: 0 });
  encerrarIntro(true);
}
function pararEscuta() { GESTOS.forEach(g => removeEventListener(g, interromper)); }

let primeiraVisita = true;
try { primeiraVisita = !sessionStorage.getItem('ck-conneck-intro'); sessionStorage.setItem('ck-conneck-intro', '1'); } catch (e) { primeiraVisita = true; }

if (reduzido || !primeiraVisita) {
  intro.style.display = 'none';
  introEncerrada = true;
  estado.logoVisivel = 1;
  if (cena && !reduzido) cena.pronto.then(() => cena.choque());
  entradaHeroi();
} else {
  gsap.set(introLogo, { autoAlpha: 0 });
  estado.coberto = true; // a abertura cobre a cena: não desenha à toa
  if (cena) cena.acordar();
  GESTOS.forEach(g => addEventListener(g, interromper, { passive: true }));
  intro.querySelector('.intro-pular').addEventListener('click', interromper);
  if (cena) cena.pronto.then(() => { if (!introEncerrada) rodarIntro(); }); else rodarIntro();
}

/* ---------- Cenas presas à rolagem ---------- */
const passos = gsap.utils.toArray('.passo');
const pontos = gsap.utils.toArray('.trilha-ponto');
const linhaTrilha = document.querySelector('.trilha-linha i');

if (cena && !reduzido) {
  ScrollTrigger.create({ trigger: '.heroi', start: 'top top', end: 'bottom top', scrub: true, onUpdate: s => { estado.heroSaida = s.progress; } });
  gsap.to('.heroi-texto', { yPercent: -18, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '.heroi', start: '40% top', end: 'bottom top', scrub: true } });

  gsap.set(passos, { autoAlpha: 0, y: 40 });
  const tlJ = gsap.timeline({
    defaults: { ease: 'power2.out' },
    scrollTrigger: {
      trigger: '.jornada', start: 'top top', end: () => '+=' + innerHeight * 3.4, pin: true, scrub: 0.6, anticipatePin: 1,
      onUpdate: s => {
        estado.jornada = s.progress;
        linhaTrilha.style.transform = `scaleX(${s.progress})`;
        pontos.forEach((p, i) => p.classList.toggle('aceso', s.progress > [0.07, 0.4, 0.71][i]));
      },
    },
  });
  tlJ.fromTo('.jornada-cab', { autoAlpha: 0.0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.06 }, 0)
    .to(passos[0], { autoAlpha: 1, y: 0, duration: 0.07 }, 0.06)
    .to(passos[0], { autoAlpha: 0, y: -40, duration: 0.05, ease: 'power2.in' }, 0.3)
    .to(passos[1], { autoAlpha: 1, y: 0, duration: 0.07 }, 0.38)
    .to(passos[1], { autoAlpha: 0, y: -40, duration: 0.05, ease: 'power2.in' }, 0.61)
    .to(passos[2], { autoAlpha: 1, y: 0, duration: 0.07 }, 0.69)
    .to({}, { duration: 0.24 }, 0.76);

  ScrollTrigger.create({
    trigger: '.escolas', start: 'top top', end: () => '+=' + innerHeight * 2.4, pin: true, anticipatePin: 1,
  });
  ScrollTrigger.create({
    trigger: '.escolas', start: 'top 85%', end: () => '+=' + innerHeight * (0.85 + 2.4), scrub: true,
    onUpdate: s => { estado.domos = s.progress; },
  });
  gsap.from('.escolas-texto', { autoAlpha: 0, y: 40, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.escolas', start: 'top 40%', toggleActions: 'play none none reverse' } });

  ScrollTrigger.create({
    trigger: '.modulos', start: 'top 92%', end: 'top 30%', scrub: true,
    onUpdate: s => { estado.opacidade = 1 - s.progress; canvas.style.opacity = String(1 - s.progress); cena.acordar(); },
  });
} else if (cena && reduzido) {
  ScrollTrigger.create({
    trigger: '.jornada', start: 'top 85%', end: 'top 25%', scrub: true,
    onUpdate: s => { estado.opacidade = 1 - s.progress; canvas.style.opacity = String(1 - s.progress); cena.marcar(); cena.acordar(); },
  });
}

/* ---------- Faixa contínua (animação em CSS) ---------- */
(() => {
  const trilho = document.querySelector('.faixa-trilho');
  const copia = trilho.querySelector('.faixa-lista').cloneNode(true); copia.setAttribute('aria-hidden', 'true');
  trilho.appendChild(copia);
})();

/* ---------- Módulos que acendem ---------- */
(() => {
  const cartoes = gsap.utils.toArray('.modulo');
  cartoes.forEach(c => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'choque-svg'); svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = '<path class="c-halo"/><path class="c-nucleo"/>';
    c.appendChild(svg);
    const [halo, nucleo] = svg.querySelectorAll('path');
    let raf = 0, fase = 0, inicio = 0, ultimoDesenho = 0, ret = null;
    const rx = gsap.quickTo(c, 'rotationX', { duration: 0.5, ease: 'power3' });
    const ry = gsap.quickTo(c, 'rotationY', { duration: 0.5, ease: 'power3' });

    function perimetro(w, h, r) {
      const pts = [], m = 7, W = w + m * 2, H = h + m * 2, R = r + m;
      const seg = [];
      // contorno de retângulo arredondado, amostrado
      const lados = [[R, 0, W - R, 0], [W, R, W, H - R], [W - R, H, R, H], [0, H - R, 0, R]];
      const cantos = [[W - R, R, -Math.PI / 2], [W - R, H - R, 0], [R, H - R, Math.PI / 2], [R, R, Math.PI]];
      for (let i = 0; i < 4; i++) {
        const [x0, y0, x1, y1] = lados[i];
        const n = Math.max(6, Math.round(Math.hypot(x1 - x0, y1 - y0) / 16));
        for (let k = 0; k < n; k++) seg.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n]);
        const [cx, cy, a0] = cantos[i];
        for (let k = 0; k < 5; k++) { const a = a0 + (Math.PI / 2) * k / 5; seg.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]); }
      }
      return seg;
    }
    function desenhar() {
      const w = c.offsetWidth, h = c.offsetHeight;
      svg.setAttribute('viewBox', `0 0 ${w + 14} ${h + 14}`);
      const base = perimetro(w, h, 22);
      const pts = base.map(([x, y]) => [x + (Math.random() - 0.5) * 4.5, y + (Math.random() - 0.5) * 4.5]);
      pts.push(pts[0]);
      const d = caminho(pts);
      const L = comprimento(pts);
      const t = (performance.now() - inicio) / 1000;
      const cheio = t < 0.28;
      halo.setAttribute('d', d); nucleo.setAttribute('d', d);
      fase += 9;
      const dash = cheio ? `${L} 0` : `${L * 0.28} ${L * 0.22}`;
      [halo, nucleo].forEach(p => { p.style.strokeDasharray = dash; p.style.strokeDashoffset = String(-fase * (L / 400)); p.style.opacity = cheio ? '1' : '.95'; });
    }
    function ligar() {
      if (reduzido) { c.classList.add('aceso'); return; }
      c.classList.add('aceso'); inicio = performance.now();
      cancelAnimationFrame(raf); desenhar();
      const passo = t => { if (t - ultimoDesenho > 55) { ultimoDesenho = t; desenhar(); } raf = requestAnimationFrame(passo); };
      raf = requestAnimationFrame(passo);
    }
    function desligar() {
      c.classList.remove('aceso'); cancelAnimationFrame(raf);
      halo.setAttribute('d', ''); nucleo.setAttribute('d', '');
      rx(0); ry(0);
    }
    if (ponteiroFino) {
      c.addEventListener('pointerenter', () => { ret = c.getBoundingClientRect(); ligar(); }, { passive: true });
      c.addEventListener('pointerleave', desligar, { passive: true });
      c.addEventListener('pointermove', e => {
        const r = ret || (ret = c.getBoundingClientRect());
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        c.style.setProperty('--mx', px * 100 + '%'); c.style.setProperty('--my', py * 100 + '%');
        if (!reduzido) { rx((0.5 - py) * 10); ry((px - 0.5) * 12); }
      }, { passive: true });
    } else {
      ScrollTrigger.create({ trigger: c, start: 'top 62%', end: 'bottom 38%', onToggle: s => s.isActive ? ligar() : desligar() });
    }
  });
  if (!reduzido) {
    gsap.from(cartoes, { autoAlpha: 0, y: 60, rotationX: -18, duration: 0.9, ease: 'power3.out', stagger: { each: 0.07, from: 'start' }, scrollTrigger: { trigger: '.grade-modulos', start: 'top 80%' } });
  }
})();

/* ---------- Mural: física leve ---------- */
(() => {
  const ops = gsap.utils.toArray('.op');
  const estados = ops.map(op => ({ el: op.querySelector('.op-corpo'), x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, modo: 'parado', inicio: 0, quicou: 0 }));
  let rodando = false, ultimo = 0;
  const G = 5200;

  function aplicar(s) { s.el.style.transform = `translate3d(${s.x.toFixed(2)}px,${s.y.toFixed(2)}px,0) rotate(${s.r.toFixed(2)}deg)${s.modo === 'arrasto' ? ' scale(1.04)' : ''}`; }
  function laco(agora) {
    const dt = Math.min(0.033, (agora - ultimo) / 1000); ultimo = agora;
    let ativo = false;
    estados.forEach(s => {
      if (s.modo === 'espera') { ativo = true; if (agora >= s.inicio) { s.modo = 'queda'; s.el.style.visibility = 'visible'; } return; }
      if (s.modo === 'queda') {
        ativo = true;
        s.vy += G * dt; s.y += s.vy * dt; s.r += s.vr * dt;
        if (s.y >= 0) {
          s.y = 0; s.quicou++;
          s.vy = -s.vy * 0.34;
          s.vr = (Math.random() - 0.5) * 220 - s.r * 3;
          if (Math.abs(s.vy) < 140 || s.quicou > 3) { s.vy = 0; s.modo = 'mola'; }
        }
      } else if (s.modo === 'mola') {
        ativo = true;
        const k = 180, c = 15;
        s.vx += (-k * s.x - c * s.vx) * dt; s.vy += (-k * s.y - c * s.vy) * dt; s.vr += (-220 * s.r - 13 * s.vr) * dt;
        s.x += s.vx * dt; s.y += s.vy * dt; s.r += s.vr * dt;
        if (Math.abs(s.x) + Math.abs(s.y) + Math.abs(s.r) < 0.25 && Math.abs(s.vx) + Math.abs(s.vy) + Math.abs(s.vr) < 2) { s.x = s.y = s.r = 0; s.modo = 'parado'; s.el.style.transform = ''; return; }
      } else if (s.modo === 'arrasto') { ativo = true; }
      if (s.modo !== 'parado') aplicar(s);
    });
    if (ativo) requestAnimationFrame(laco); else rodando = false;
  }
  function acordar() { if (!rodando) { rodando = true; ultimo = performance.now(); requestAnimationFrame(laco); } }

  function soltar() {
    const t0 = performance.now();
    estados.forEach((s, i) => {
      if (getComputedStyle(ops[i]).display === 'none') return;
      const r = s.el.getBoundingClientRect();
      s.y = -(r.bottom + 60 + Math.random() * 120); s.x = 0; s.vy = 0; s.vx = 0;
      s.r = (Math.random() - 0.5) * 36; s.vr = (Math.random() - 0.5) * 40; s.quicou = 0;
      s.modo = 'espera'; s.inicio = t0 + i * 130 + Math.random() * 60;
      s.el.style.visibility = 'hidden';
      aplicar(s);
    });
    acordar();
  }

  if (!reduzido) {
    ScrollTrigger.create({ trigger: '#quadro', start: 'top 72%', once: true, onEnter: soltar });
    if (!ponteiroFino) return;
    // Arrastar e soltar: o cartão volta ao mural com mola
    estados.forEach(s => {
      let px = 0, py = 0, ox = 0, oy = 0, ux = 0, uy = 0, ut = 0, id = null;
      s.el.addEventListener('pointerdown', e => {
        if (e.target.closest('.fav') || s.modo === 'espera' || s.modo === 'queda') return;
        id = e.pointerId; s.el.setPointerCapture(id);
        px = e.clientX; py = e.clientY; ox = s.x; oy = s.y; ux = e.clientX; uy = e.clientY; ut = performance.now();
        s.modo = 'arrasto'; s.vx = s.vy = 0; acordar();
        s.el.classList.add('erguido');
      });
      s.el.addEventListener('pointermove', e => {
        if (e.pointerId !== id) return;
        const agora = performance.now(), dtt = Math.max(1, agora - ut) / 1000;
        s.vx = (e.clientX - ux) / dtt; s.vy = (e.clientY - uy) / dtt; ux = e.clientX; uy = e.clientY; ut = agora;
        s.x = ox + e.clientX - px; s.y = oy + (e.pointerType === 'mouse' ? e.clientY - py : 0);
        s.r = gsap.utils.clamp(-18, 18, s.vx * 0.012);
        aplicar(s);
      });
      const fim = e => {
        if (e.pointerId !== id) return;
        id = null; s.modo = 'mola'; s.vr = s.vx * 0.02; acordar();
        s.el.classList.remove('erguido');
      };
      s.el.addEventListener('pointerup', fim); s.el.addEventListener('pointercancel', fim);
    });
  }

  // Favoritos
  document.querySelectorAll('.fav').forEach(b => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-label', on ? 'Remover dos favoritos' : 'Salvar nos favoritos');
    if (on && !reduzido) { gsap.fromTo(b, { scale: 0.7 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1,0.4)' }); faiscaEm(b, 6, 26); }
  }));

  // Filtros com Flip
  const filtros = document.querySelectorAll('.filtro');
  filtros.forEach(f => f.addEventListener('click', () => {
    const tipo = f.dataset.filtro;
    filtros.forEach(x => { const a = x === f; x.classList.toggle('ativo', a); x.setAttribute('aria-pressed', String(a)); });
    const estadoFlip = Flip.getState(ops);
    ops.forEach(op => { op.style.display = (tipo === 'todas' || op.dataset.tipo === tipo) ? '' : 'none'; });
    if (reduzido) return;
    Flip.from(estadoFlip, {
      duration: 0.7, ease: 'power3.inOut', absolute: true, stagger: 0.03,
      onEnter: els => gsap.fromTo(els, { opacity: 0, y: -220, rotation: () => (Math.random() - 0.5) * 30 }, { opacity: 1, y: 0, rotation: 0, duration: 0.9, ease: 'bounce.out', stagger: 0.06 }),
      onLeave: els => gsap.to(els, { opacity: 0, scale: 0.8, y: 40, duration: 0.35, ease: 'power2.in' }),
    });
  }));
})();

/* ---------- Perfis com Flip ---------- */
(() => {
  const DADOS = {
    escola: [
      ['Gestão e secretaria', 'A instituição solicita o ingresso, a CK analisa, e a escola organiza o seu ambiente com segurança.'],
      ['Turmas e períodos', 'Cursos, séries, disciplinas, turmas e matrículas.'],
      ['Importação por CSV', 'Cada linha é validada antes. Se houver erro, nada é importado.'],
      ['Comunicados com ciência', 'Saiba quem confirmou a leitura.'],
      ['Relatórios', 'Indicadores de engajamento e exportação em PDF, XLSX e CSV.'],
    ],
    professor: [
      ['Professor', 'Da publicação da atividade à devolutiva, com os conteúdos da aula registrados e os planos de ensino validados.'],
      ['Atividades e materiais', 'Publique com prazo e anexos.'],
      ['Correção e reenvio', 'Devolutiva para cada entrega e pedido de reenvio quando precisar.'],
      ['Planos de ensino', 'Versões guardadas e fluxo de validação.'],
      ['Dúvidas da turma', 'Responda na central de dúvidas pedagógicas.'],
    ],
    estudante: [
      ['Estudante', 'A rotina da escola, os próprios objetivos e as oportunidades que combinam com a sua etapa, num só lugar.'],
      ['Atividades pendentes', 'Tudo que vence primeiro aparece primeiro.'],
      ['Diagnóstico', 'Descubra o que já domina e o que falta para o seu objetivo.'],
      ['Plano de estudos', 'Montado conforme o tempo que você tem disponível.'],
      ['Revisão e oportunidades', 'Conteúdos para revisar e vagas recomendadas pela etapa escolar.'],
    ],
  };
  const painel = document.getElementById('painel-perfil');
  const tiles = gsap.utils.toArray('.tile');
  const abas = gsap.utils.toArray('.aba');
  const luz = document.querySelector('.aba-luz');
  let atual = 'escola';
  function preencher(p) { tiles.forEach((t, i) => { t.querySelector('h3').textContent = DADOS[p][i][0]; t.querySelector('p').textContent = DADOS[p][i][1]; }); }
  preencher('escola');

  function trocar(aba, foco) {
    const p = aba.dataset.perfil;
    if (p === atual) return;
    atual = p;
    abas.forEach(a => { const on = a === aba; a.classList.toggle('ativa', on); a.setAttribute('aria-selected', String(on)); a.tabIndex = on ? 0 : -1; });
    painel.setAttribute('aria-labelledby', aba.id);
    if (foco) aba.focus();
    const textos = painel.querySelectorAll('h3, p');
    if (reduzido) { aba.appendChild(luz); painel.className = 'painel-perfil perfil-' + p; preencher(p); return; }
    gsap.to(textos, {
      autoAlpha: 0, y: 8, duration: 0.16, ease: 'power2.in', onComplete: () => {
        const st = Flip.getState([...tiles, luz]);
        aba.appendChild(luz);
        painel.className = 'painel-perfil perfil-' + p;
        preencher(p);
        Flip.from(st, { duration: 0.8, ease: 'power4.inOut', absolute: true, nested: true, stagger: 0.025 });
        gsap.fromTo(textos, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5, delay: 0.45, stagger: 0.03, ease: 'power3.out' });
      },
    });
  }
  abas.forEach((a, i) => {
    a.addEventListener('click', () => trocar(a));
    a.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const n = abas[(i + (e.key === 'ArrowRight' ? 1 : abas.length - 1)) % abas.length];
      trocar(n, true);
    });
  });
  if (!reduzido) gsap.from(tiles, { autoAlpha: 0, y: 50, scale: 0.94, duration: 0.8, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: painel, start: 'top 80%' } });
})();

/* ---------- Chamada final: o raio ---------- */
(() => {
  const sec = document.getElementById('final');
  const svg = document.getElementById('final-raio');
  const caminhos = svg.querySelectorAll('path');
  const flash = sec.querySelector('.final-flash');
  let laco = null;
  function golpe(animar) {
    const w = sec.clientWidth, h = sec.clientHeight;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const y0 = h * (0.18 + Math.random() * 0.15), y1 = h * (0.7 + Math.random() * 0.15);
    const pts = raio2D(-30, y0, w + 30, y1, 0.11, 8, 0.58);
    const d = comRamos(pts, w < 600 ? 3 : 6, Math.min(w, h) * 0.22);
    const L = comprimento(pts) * 1.5;
    caminhos.forEach(p => p.setAttribute('d', d));
    if (!animar) { gsap.set(caminhos, { opacity: 0.5, strokeDasharray: 'none' }); return; }
    const tl = gsap.timeline();
    tl.set(caminhos, { opacity: 1, strokeDasharray: L, strokeDashoffset: L })
      .to(caminhos, { strokeDashoffset: 0, duration: 0.3, ease: 'power4.in' })
      .to(flash, { opacity: 1, duration: 0.05 })
      .to(flash, { opacity: 0, duration: 0.7, ease: 'power2.out' })
      .to('.final h2', { keyframes: { x: [-8, 7, -5, 3, -1, 0] }, duration: 0.45, ease: 'none' }, '<')
      .to(caminhos, { opacity: 0.0, duration: 0.08, repeat: 3, yoyo: true }, '<0.05')
      .to(caminhos, { opacity: 0, duration: 1.2, ease: 'power2.in' }, '+=0.5');
  }
  if (reduzido) { golpe(false); return; }
  function ciclo() { if (laco) laco.kill(); golpe(true); laco = gsap.delayedCall(3.6, ciclo); }
  ScrollTrigger.create({
    trigger: sec, start: 'top 55%', end: 'bottom top',
    onEnter: ciclo, onEnterBack: ciclo,
    onLeave: () => laco && laco.kill(), onLeaveBack: () => laco && laco.kill(),
  });
  const div = new SplitText('.final h2', { type: 'words' });
  gsap.from(div.words, { yPercent: 60, autoAlpha: 0, duration: 0.9, ease: 'power4.out', stagger: 0.06, scrollTrigger: { trigger: sec, start: 'top 60%' } });
})();

/* ---------- Faíscas de clique ---------- */
function faiscaEm(el, quant = 8, tam = 40) {
  if (reduzido) return;
  const r = el.getBoundingClientRect();
  faiscaXY(r.left + r.width / 2, r.top + r.height / 2, quant, tam);
}
function faiscaXY(x, y, quant = 8, tam = 40) {
  if (reduzido) return;
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const T = tam * 2.6;
  s.setAttribute('viewBox', `${-T} ${-T} ${T * 2} ${T * 2}`); s.setAttribute('aria-hidden', 'true');
  Object.assign(s.style, { position: 'fixed', left: x - T + 'px', top: y - T + 'px', width: T * 2 + 'px', height: T * 2 + 'px', pointerEvents: 'none', zIndex: 2147483400, overflow: 'visible' });
  let d = '';
  for (let i = 0; i < quant; i++) { const a = (i / quant) * Math.PI * 2 + Math.random() * 0.5; const r0 = tam * 0.35, r1 = tam * (0.9 + Math.random() * 0.8); d += caminho(raio2D(Math.cos(a) * r0, Math.sin(a) * r0, Math.cos(a) * r1, Math.sin(a) * r1, 0.3, 3)); }
  s.innerHTML = `<path d="${d}" fill="none" stroke="rgba(56,189,248,.55)" stroke-width="6" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#0784d6" stroke-width="2" stroke-linecap="round"/>`;
  document.body.appendChild(s);
  gsap.fromTo(s, { scale: 0.6, opacity: 1 }, { scale: 1.15, opacity: 0, duration: 0.45, ease: 'power2.out', onComplete: () => s.remove() });
}

/* ---------- Botões que levam ao app ---------- */
// São links comuns (entrar, solicitar ingresso); o clique só solta a faísca antes de a página trocar.
document.querySelectorAll('.acao-app').forEach(b => b.addEventListener('click', () => faiscaEm(b, 10, 46)));

/* ---------- Cursor e botões magnéticos ---------- */
if (ponteiroFino && !reduzido) {
  const cur = document.querySelector('.cursor');
  const ponto = cur.querySelector('.cursor-ponto'), anel = cur.querySelector('.cursor-anel');
  const px = gsap.quickTo(ponto, 'x', { duration: 0.08 }), py = gsap.quickTo(ponto, 'y', { duration: 0.08 });
  const ax = gsap.quickTo(anel, 'x', { duration: 0.35, ease: 'power3' }), ay = gsap.quickTo(anel, 'y', { duration: 0.35, ease: 'power3' });
  addEventListener('pointermove', e => { px(e.clientX); py(e.clientY); ax(e.clientX); ay(e.clientY); }, { passive: true });
  document.addEventListener('pointerover', e => { cur.classList.toggle('sobre', !!e.target.closest('a, button, .op-corpo, .modulo')); }, { passive: true });
  addEventListener('pointerdown', e => { cur.classList.add('pressionado'); if (!e.target.closest('.op-corpo')) faiscaXY(e.clientX, e.clientY, 6, 22); });
  addEventListener('pointerup', () => cur.classList.remove('pressionado'));
  document.querySelectorAll('.mag').forEach(b => {
    const mx = gsap.quickTo(b, 'x', { duration: 0.4, ease: 'power3' }), my = gsap.quickTo(b, 'y', { duration: 0.4, ease: 'power3' });
    let r = null;
    b.addEventListener('pointerenter', () => { gsap.set(b, { x: 0, y: 0 }); r = b.getBoundingClientRect(); }, { passive: true });
    b.addEventListener('pointermove', e => { if (!r) return; mx((e.clientX - r.left - r.width / 2) * 0.3); my((e.clientY - r.top - r.height / 2) * 0.4); }, { passive: true });
    b.addEventListener('pointerleave', () => { r = null; gsap.to(b, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1,0.35)' }); }, { passive: true });
  });
}

/* ---------- Menu e âncoras ---------- */
const menu = document.getElementById('menu');
const menuBotao = document.querySelector('.menu-botao');
menuBotao.addEventListener('click', () => {
  const aberto = menuBotao.getAttribute('aria-expanded') !== 'true';
  menuBotao.setAttribute('aria-expanded', String(aberto));
  menuBotao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  menu.classList.toggle('aberto', aberto);
});
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const alvo = document.querySelector(a.getAttribute('href'));
  if (!alvo) return;
  menu.classList.remove('aberto'); menuBotao.setAttribute('aria-expanded', 'false'); menuBotao.setAttribute('aria-label', 'Abrir menu');
  e.preventDefault();
  scrollTo({ top: alvo.getBoundingClientRect().top + scrollY, behavior: reduzido ? 'auto' : 'smooth' });
  if (a.classList.contains('pular')) { setTimeout(() => document.getElementById('conteudo').focus({ preventScroll: true }), 50); }
}));
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('aberto')) { menuBotao.click(); menuBotao.focus(); } });

addEventListener('load', () => ScrollTrigger.refresh());

/* ---------- Senhor ConneCK em 3D (carrega só quando a seção se aproxima) ---------- */
(() => {
  const sec = document.getElementById('mascote');
  const tela = sec && sec.querySelector('.mascote-canvas');
  if (!tela) return;
  const botoes = [...sec.querySelectorAll('.humor')];
  let cabeca = null, humorAtual = 'feliz';
  function escolher(b) {
    humorAtual = b.dataset.humor;
    botoes.forEach(x => { const on = x === b; x.classList.toggle('ativo', on); x.setAttribute('aria-pressed', String(on)); });
    if (cabeca) { cabeca.humor(humorAtual); if (humorAtual !== 'falando' && humorAtual !== 'pensando') cabeca.reagir(); }
  }
  botoes.forEach(b => b.addEventListener('click', () => escolher(b)));
  tela.addEventListener('click', () => { if (cabeca) cabeca.reagir(); });
  if (corpo.classList.contains('sem-webgl')) return;
  const obs = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    obs.disconnect();
    import('./cabeca.js').then(({ criarCabeca }) => {
      cabeca = criarCabeca(tela, { reduzido });
      if (!cabeca) return;
      window.__senhorConneck = cabeca;
      cabeca.carga.then(() => cabeca.humor(humorAtual));
    }).catch(() => undefined);
  }, { rootMargin: '120% 0px' });
  obs.observe(sec);
})();
