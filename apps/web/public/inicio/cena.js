// ConneCK · cena 3D "Conexões que acendem"
// Uma única cena: rede de cristais ligados por arcos elétricos, câmera que viaja
// pelo caminho do estudante e escolas isoladas em cúpulas de vidro.
// Desempenho: cristais e brilhos instanciados, arcos num único buffer, nenhuma
// alocação por quadro, governador adaptativo e laço parado quando a cena some.
import * as THREE from './vendor/three/three.module.js';
import { perfil, criarGovernador, quandoVisivel } from './desempenho.js';

const TAU = Math.PI * 2;
const V3 = THREE.Vector3;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

function aleatorio(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Ícones desenhados em traço (grade 24x24), usados dentro dos cristais
const ICONES = [
  ['M3 21h18M5 21V11M19 21V11M2 11l10-6 10 6M10 21v-5h4v5M12 5V1.8h3.2'],                                // escola
  ['M9.5 3.5h11v9h-11zM7 7.5a2.2 2.2 0 1 1-4.4 0a2.2 2.2 0 1 1 4.4 0M2 21v-5.5a3 3 0 0 1 3-3h2.5l4.5-3.2'], // professor
  ['M2 9.5l10-5 10 5-10 5zM6 11.6v4.6c3.2 2.4 8.8 2.4 12 0v-4.6M22 9.5v6'],                            // estudante
  ['M9 2.5h6v3H9zM8 4H5v17h14V4h-3M8.5 13l2.5 2.5 4.5-5'],                                              // atividade
  ['M3 8h18v12H3zM8.5 8V4.8h7V8M3 13.5h18M10.8 12.3h2.4v2.6h-2.4z'],                                     // oportunidade
];
const TIPOS = { escola: 0, professor: 1, estudante: 2, atividade: 3, oportunidade: 4 };

function criarAtlas() {
  const c = document.createElement('canvas');
  c.width = 128 * 5; c.height = 128;
  const g = c.getContext('2d');
  g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineJoin = 'round';
  ICONES.forEach((d, i) => {
    g.save(); g.translate(i * 128 + 18, 18); g.scale(92 / 24, 92 / 24); g.lineWidth = 2.15;
    d.forEach(p => g.stroke(new Path2D(p)));
    g.restore();
  });
  const t = new THREE.CanvasTexture(c);
  t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

function texturaBrilho() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,255,.5)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

/* ------------------------------------------------------------------ */
/* Arcos elétricos: fitas voltadas para a câmera, num único buffer       */
/* ------------------------------------------------------------------ */
const SEG = 16, PTS = SEG + 1;

function fractal(j, rough, R) {
  j.fill(0);
  (function sub(a, b, s) {
    if (b - a < 2) return;
    const m = (a + b) >> 1;
    j[m * 2] = (j[a * 2] + j[b * 2]) / 2 + (R() * 2 - 1) * s;
    j[m * 2 + 1] = (j[a * 2 + 1] + j[b * 2 + 1]) / 2 + (R() * 2 - 1) * s;
    sub(a, m, s * rough); sub(m, b, s * rough);
  })(0, SEG, 1);
}

function novoRaio(R, o = {}) {
  return {
    jit: new Float32Array(PTS * 2), prox: -1, flick: 1, querRamo: false,
    amp: o.amp ?? 0.1, rough: o.rough ?? 0.56, regen: o.regen ?? 0.1,
    curva: o.curva ?? (0.08 + R() * 0.14), ang: R() * TAU, largura: o.largura ?? 0.14,
    ramo: o.ramo ?? 0, sem: R(), maxAmp: o.maxAmp ?? 0.6,
  };
}

function criarRaios(cap, R, congelado) {
  const nv = cap * PTS * 2;
  const pos = new Float32Array(nv * 3), lado = new Float32Array(nv), tt = new Float32Array(nv);
  const ii = new Float32Array(nv), ss = new Float32Array(nv);
  const idx = new Uint16Array(cap * SEG * 6);
  let k = 0;
  for (let b = 0; b < cap; b++) for (let i = 0; i < SEG; i++) {
    const v = (b * PTS + i) * 2;
    idx[k++] = v; idx[k++] = v + 1; idx[k++] = v + 2; idx[k++] = v + 1; idx[k++] = v + 3; idx[k++] = v + 2;
  }
  for (let b = 0; b < cap; b++) for (let i = 0; i < PTS; i++) {
    const v = (b * PTS + i) * 2; lado[v] = -1; lado[v + 1] = 1; tt[v] = tt[v + 1] = i / SEG;
  }
  const geo = new THREE.BufferGeometry();
  const aPos = new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage);
  const aI = new THREE.BufferAttribute(ii, 1).setUsage(THREE.DynamicDrawUsage);
  const aS = new THREE.BufferAttribute(ss, 1).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', aPos); geo.setAttribute('aI', aI); geo.setAttribute('aSem', aS);
  geo.setAttribute('aLado', new THREE.BufferAttribute(lado, 1));
  geo.setAttribute('aT', new THREE.BufferAttribute(tt, 1));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));

  const uniforms = {
    uTempo: { value: 0 },
    uHalo: { value: new THREE.Color('#38bdf8') },
    uNucleo: { value: new THREE.Color('#0784d6') },
    uQuente: { value: new THREE.Color('#e9fbff') },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, depthTest: true, side: THREE.DoubleSide,
    vertexShader: /* glsl */`
      attribute float aLado; attribute float aT; attribute float aI; attribute float aSem;
      varying float vL; varying float vT; varying float vI; varying float vS;
      void main(){ vL=aLado; vT=aT; vI=aI; vS=aSem; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.0); }`,
    fragmentShader: /* glsl */`
      uniform float uTempo; uniform vec3 uHalo; uniform vec3 uNucleo; uniform vec3 uQuente;
      varying float vL; varying float vT; varying float vI; varying float vS;
      void main(){
        float d=abs(vL);
        float halo=exp(-d*d*3.6);
        float nucleo=smoothstep(0.36,0.07,d);
        float quente=smoothstep(0.13,0.0,d);
        float x=fract(vT-uTempo*0.85+vS)-0.5;
        float pulso=exp(-x*x*60.0);
        vec3 cor=mix(uHalo,uNucleo,nucleo);
        cor=mix(cor,uQuente,quente*(0.5+0.5*pulso));
        float a=(halo*0.3+nucleo*0.95)*vI*(0.78+0.45*pulso);
        gl_FragColor=vec4(cor,clamp(a,0.0,1.0));
        #include <colorspace_fragment>
      }`,
  });
  const malha = new THREE.Mesh(geo, mat);
  malha.frustumCulled = false; malha.renderOrder = 10;

  const P = new Float32Array(PTS * 3);
  const A = new V3(), B = new V3(), D = new V3(), p1 = new V3(), p2 = new V3(), bul = new V3(), up = new V3();
  const T = new V3(), Vw = new V3(), S = new V3(), dir = new V3();
  let n = 0, cam = null, tempo = 0;
  let semRamos = false;

  // Ramos e faíscas: piscina fixa, sem alocar durante a animação
  const MAXR = 40;
  const ramos = Array.from({ length: MAXR }, () => ({ d: novoRaio(R, { amp: 0.22, regen: 0.05, curva: 0.05 }), a: new V3(), b: new V3(), fim: -1, I: 0 }));
  function slot() { for (let i = 0; i < MAXR; i++) if (ramos[i].fim < tempo) return ramos[i]; return null; }

  function desenhar(desc, a, b, I) {
    if (n >= cap || I < 0.012) return;
    A.copy(a); B.copy(b);
    D.subVectors(B, A); const len = D.length(); if (len < 1e-4) return;
    D.divideScalar(len);
    if (tempo >= desc.prox) {
      fractal(desc.jit, desc.rough, R);
      desc.prox = congelado ? Infinity : tempo + desc.regen * (0.55 + R() * 0.9);
      desc.flick = congelado ? 1 : 0.6 + R() * 0.4;
      desc.querRamo = !congelado && !semRamos && I > 0.45 && R() < desc.ramo;
    }
    up.set(0, 1, 0); if (Math.abs(D.y) > 0.92) up.set(1, 0, 0);
    p1.crossVectors(D, up).normalize(); p2.crossVectors(D, p1).normalize();
    bul.copy(p1).multiplyScalar(Math.cos(desc.ang)).addScaledVector(p2, Math.sin(desc.ang)).multiplyScalar(desc.curva * len);
    const amp = Math.min(desc.amp * len, desc.maxAmp);
    const jit = desc.jit;
    for (let i = 0; i < PTS; i++) {
      const t = i / SEG, s = Math.sin(Math.PI * t), sa = Math.pow(s, 0.7) * amp;
      P[i * 3] = A.x + D.x * len * t + bul.x * s + (p1.x * jit[i * 2] + p2.x * jit[i * 2 + 1]) * sa;
      P[i * 3 + 1] = A.y + D.y * len * t + bul.y * s + (p1.y * jit[i * 2] + p2.y * jit[i * 2 + 1]) * sa;
      P[i * 3 + 2] = A.z + D.z * len * t + bul.z * s + (p1.z * jit[i * 2] + p2.z * jit[i * 2 + 1]) * sa;
    }
    if (desc.querRamo) {
      desc.querRamo = false;
      const r = slot();
      if (r) {
        const k = 4 + Math.floor(R() * 9);
        r.a.set(P[k * 3], P[k * 3 + 1], P[k * 3 + 2]);
        dir.set(D.x + (R() - 0.5) * 1.8, D.y + (R() - 0.5) * 1.8, D.z + (R() - 0.5) * 1.8).normalize();
        r.b.copy(r.a).addScaledVector(dir, len * (0.16 + R() * 0.2));
        r.d.largura = desc.largura * 0.55; r.d.amp = 0.22; r.d.prox = -1;
        r.fim = tempo + 0.08 + R() * 0.12; r.I = I * 0.8;
      }
    }
    const base = n * PTS * 2; n++;
    const w = desc.largura, cp = cam.position;
    for (let i = 0; i < PTS; i++) {
      const i0 = i > 0 ? i - 1 : 0, i1 = i < SEG ? i + 1 : SEG;
      T.set(P[i1 * 3] - P[i0 * 3], P[i1 * 3 + 1] - P[i0 * 3 + 1], P[i1 * 3 + 2] - P[i0 * 3 + 2]).normalize();
      Vw.set(cp.x - P[i * 3], cp.y - P[i * 3 + 1], cp.z - P[i * 3 + 2]);
      S.crossVectors(T, Vw).normalize();
      const s = Math.sin(Math.PI * i / SEG);
      const hw = w * 0.5 * (0.5 + 0.5 * Math.sqrt(s));
      const v = base + i * 2;
      pos[v * 3] = P[i * 3] - S.x * hw; pos[v * 3 + 1] = P[i * 3 + 1] - S.y * hw; pos[v * 3 + 2] = P[i * 3 + 2] - S.z * hw;
      pos[v * 3 + 3] = P[i * 3] + S.x * hw; pos[v * 3 + 4] = P[i * 3 + 1] + S.y * hw; pos[v * 3 + 5] = P[i * 3 + 2] + S.z * hw;
      ii[v] = ii[v + 1] = I * desc.flick;
      ss[v] = ss[v + 1] = desc.sem;
    }
  }

  return {
    malha, uniforms,
    set semRamos(v) { semRamos = v; },
    inicio(c, t) { n = 0; cam = c; tempo = t; },
    desenhar,
    fim() {
      for (let i = 0; i < MAXR; i++) { const r = ramos[i]; if (r.fim >= tempo) desenhar(r.d, r.a, r.b, r.I); }
      geo.setDrawRange(0, n * SEG * 6);
      const usados = n * PTS * 2;
      aPos.clearUpdateRanges(); aPos.addUpdateRange(0, usados * 3); aPos.needsUpdate = true;
      aI.clearUpdateRanges(); aI.addUpdateRange(0, usados); aI.needsUpdate = true;
      aS.clearUpdateRanges(); aS.addUpdateRange(0, usados); aS.needsUpdate = true;
    },
    faisca(ponto, quant, tam, I, dur) {
      if (semRamos) return;
      for (let k = 0; k < quant; k++) {
        const r = slot(); if (!r) return;
        dir.set(R() - 0.5, R() - 0.5, R() - 0.5).normalize();
        r.a.copy(ponto); r.b.copy(ponto).addScaledVector(dir, tam * (0.5 + R() * 0.7));
        r.d.largura = 0.08; r.d.amp = 0.25; r.d.prox = -1;
        r.fim = tempo + dur * (0.6 + R() * 0.6); r.I = I;
      }
    },
  };
}

/* ------------------------------------------------------------------ */
export function criarCena(canvas, estado) {
  const teste = document.createElement('canvas');
  if (!teste.getContext('webgl2')) return null;
  const pf = perfil();
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !(pf.celular && pf.dprInicial > 1), alpha: true, powerPreference: 'high-performance' });
  } catch (e) { return null; }
  renderer.setPixelRatio(pf.dprInicial);
  renderer.setClearColor(0x000000, 0);

  const congelado = !!estado.reduzido;
  const R = aleatorio(20261212);
  const cena = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 120);
  camera.position.set(0, 0, 16);

  const atlas = criarAtlas();
  const brilho = texturaBrilho();
  const uTempo = { value: 0 };
  const raios = criarRaios(pf.celular ? 110 : 170, R, congelado);
  cena.add(raios.malha);

  /* ---------- Cristais: uma malha instanciada ---------- */
  const LOCAL_J = [new V3(-4.3, -2.3, 1.6), new V3(0.4, 3.5, -2.2), new V3(4.8, -1.1, 1.3)];
  const TIPO_J = [TIPOS.atividade, TIPOS.estudante, TIPOS.oportunidade];
  const TOTAL = pf.celular ? 17 : 27;
  const nos = [];
  for (let i = 0; i < TOTAL; i++) {
    let p, r, tipo, jornada = -1;
    if (i < 3) { p = LOCAL_J[i].clone(); r = 0.8; tipo = TIPO_J[i]; jornada = i; }
    else {
      for (let tent = 0; tent < 40; tent++) {
        const u = R() * 2 - 1, a = R() * TAU, rr = 3.6 + R() * 3.4;
        const s = Math.sqrt(1 - u * u);
        p = new V3(Math.cos(a) * s * rr * 1.18, u * rr * 0.86, Math.sin(a) * s * rr * 0.62);
        const frente = Math.abs(p.x) < 2.9 && Math.abs(p.y) < 3.0 && p.z > -1.6;
        if (!frente && nos.every(o => o.p.distanceTo(p) > 1.75)) break;
      }
      r = 0.36 + R() * 0.26; tipo = i % 5;
    }
    nos.push({ i, p, r, tipo, jornada, fase: R() * TAU, energia: 0, mundo: new V3(), pd: new V3(), angD: 0, domo: i % 3, profundidade: 0, escala: 0 });
  }

  const geoNo = pf.celular ? new THREE.SphereGeometry(1, 28, 18) : new THREE.SphereGeometry(1, 40, 26);
  const aIcone = new THREE.InstancedBufferAttribute(new Float32Array(TOTAL), 1);
  const aEnergia = new THREE.InstancedBufferAttribute(new Float32Array(TOTAL), 1).setUsage(THREE.DynamicDrawUsage);
  geoNo.setAttribute('aIcone', aIcone); geoNo.setAttribute('aEnergia', aEnergia);
  const matNo = new THREE.ShaderMaterial({
    uniforms: { uAtlas: { value: atlas } }, transparent: true, depthWrite: false,
    vertexShader: /* glsl */`
      attribute float aIcone; attribute float aEnergia;
      varying vec3 vN; varying vec3 vV; varying float vIcone; varying float vEnergia;
      void main(){
        vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.0);
        vN=normalize(normalMatrix*mat3(instanceMatrix)*normal); vV=normalize(-mv.xyz);
        vIcone=aIcone; vEnergia=aEnergia;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D uAtlas;
      varying vec3 vN; varying vec3 vV; varying float vIcone; varying float vEnergia;
      void main(){
        vec3 n=normalize(vN); vec3 v=normalize(vV);
        float nv=max(dot(n,v),0.0);
        float fres=pow(1.0-nv,2.1);
        vec2 iuv=(n.xy-v.xy)*0.62+0.5;
        float ic=texture2D(uAtlas,vec2((vIcone+clamp(iuv.x,0.0,1.0))/5.0,clamp(iuv.y,0.0,1.0))).a*smoothstep(0.3,0.62,nv);
        vec3 L=normalize(vec3(-0.45,0.65,0.62));
        float spec=pow(max(dot(reflect(-L,n),v),0.0),56.0);
        float spec2=pow(max(dot(reflect(-normalize(vec3(0.55,-0.5,0.45)),n),v),0.0),10.0)*0.22;
        vec3 corpo=mix(vec3(0.975,0.99,1.0),vec3(0.62,0.9,1.0),smoothstep(0.1,-0.95,n.y)*0.75);
        corpo*=0.9+0.1*dot(n,L);
        vec3 cor=mix(corpo,vec3(0.03,0.56,0.86),fres*0.88);
        cor=mix(cor,vec3(0.0,0.36,0.6),ic*0.95);
        cor+=vec3(0.22,0.74,0.97)*vEnergia*(0.45*fres+0.12);
        cor=mix(cor,vec3(1.0),clamp(spec+spec2,0.0,1.0));
        float a=0.5+fres*0.45+ic*0.6+spec+spec2+vEnergia*0.15;
        gl_FragColor=vec4(cor,clamp(a,0.0,1.0));
        #include <colorspace_fragment>
      }`,
  });
  const cristais = new THREE.InstancedMesh(geoNo, matNo, TOTAL);
  cristais.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  cristais.frustumCulled = false; cristais.renderOrder = 2;
  cena.add(cristais);
  const ordem = nos.map((_, i) => i);
  const porProfundidade = (a, b) => nos[b].profundidade - nos[a].profundidade;

  /* ---------- Brilhos (halos dos nós e ponto de energia): Points num só desenho ---------- */
  const NB = TOTAL + 2;
  const bPos = new Float32Array(NB * 3), bTam = new Float32Array(NB), bAlfa = new Float32Array(NB), bCor = new Float32Array(NB);
  const geoB = new THREE.BufferGeometry();
  const aBPos = new THREE.BufferAttribute(bPos, 3).setUsage(THREE.DynamicDrawUsage);
  const aBTam = new THREE.BufferAttribute(bTam, 1).setUsage(THREE.DynamicDrawUsage);
  const aBAlfa = new THREE.BufferAttribute(bAlfa, 1).setUsage(THREE.DynamicDrawUsage);
  geoB.setAttribute('position', aBPos); geoB.setAttribute('aTam', aBTam); geoB.setAttribute('aAlfa', aBAlfa);
  geoB.setAttribute('aCor', new THREE.BufferAttribute(bCor, 1));
  bCor[TOTAL + 1] = 1; // núcleo do cursor em azul profundo
  const uEscalaPonto = { value: 1 };
  const brilhos = new THREE.Points(geoB, new THREE.ShaderMaterial({
    uniforms: { uEscala: uEscalaPonto }, transparent: true, depthWrite: false,
    vertexShader: /* glsl */`
      attribute float aTam; attribute float aAlfa; attribute float aCor; uniform float uEscala;
      varying float vA; varying float vC;
      void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); vA=aAlfa; vC=aCor;
        gl_PointSize=min(aTam*uEscala/-mv.z, 512.0); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: /* glsl */`
      varying float vA; varying float vC;
      void main(){ float d=length(gl_PointCoord-0.5)*2.0; if(d>1.0) discard;
        float g=exp(-d*d*4.5);
        vec3 cor=mix(vec3(0.22,0.74,0.97),vec3(0.0,0.46,0.71),vC);
        gl_FragColor=vec4(cor,g*vA);
        #include <colorspace_fragment>
      }`,
  }));
  brilhos.frustumCulled = false; brilhos.renderOrder = 1;
  cena.add(brilhos);

  /* ---------- Logo em relevo (altura calculada uma vez na CPU) ---------- */
  const LW = 4.9, LH = 4.9 * 900 / 877;
  const SEGL = pf.celular ? 90 : 140;
  const geoLogo = new THREE.PlaneGeometry(LW, LH, SEGL, SEGL);
  const aAlt = new Float32Array((SEGL + 1) * (SEGL + 1));
  geoLogo.setAttribute('aAlt', new THREE.BufferAttribute(aAlt, 1));
  const uLogo = {
    uMapa: { value: null }, uTempo, uVarre: { value: 0 }, uChoque: { value: 0 }, uOpac: { value: 0 }, uLuz: { value: new THREE.Vector2(0, 0) },
  };
  const matLogo = new THREE.ShaderMaterial({
    uniforms: uLogo, transparent: true, depthWrite: true,
    vertexShader: /* glsl */`
      attribute float aAlt; uniform float uChoque; uniform float uTempo;
      varying vec2 vUv; varying vec3 vP;
      void main(){
        vUv=uv; vec3 p=position;
        float dd=distance(uv,vec2(0.5,0.55));
        p.z+=aAlt*0.42+sin(dd*28.0-uTempo*22.0)*uChoque*0.07*(1.0-dd);
        vec4 w=modelMatrix*vec4(p,1.0); vP=w.xyz;
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D uMapa; uniform float uChoque; uniform float uOpac; uniform float uVarre; uniform vec2 uLuz;
      varying vec2 vUv; varying vec3 vP;
      void main(){
        vec4 t=texture2D(uMapa,vUv);
        if(t.a<0.03) discard;
        vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));
        vec3 L=normalize(vec3(uLuz.x*0.9-0.25,uLuz.y*0.7+0.45,0.85));
        float dif=0.84+0.22*max(dot(n,L),0.0);
        float spec=pow(max(dot(reflect(-L,n),vec3(0.0,0.0,1.0)),0.0),30.0)*0.3;
        vec3 c=t.rgb*dif+spec*t.a;
        float var=fract(uVarre)*2.6-0.8;
        float faixa=smoothstep(0.09,0.0,abs(vUv.x*0.75+vUv.y*0.45-var));
        c+=vec3(0.5,0.88,1.0)*faixa*0.28*t.a;
        c=mix(c,vec3(0.86,0.97,1.0),uChoque*0.75);
        gl_FragColor=vec4(c,t.a*uOpac);
        #include <colorspace_fragment>
      }`,
  });
  const logo = new THREE.Mesh(geoLogo, matLogo);
  logo.renderOrder = 1; logo.frustumCulled = false;
  cena.add(logo);
  let logoPronto = false;
  function alturasDaLogo(img) {
    const N = SEGL + 1, c = document.createElement('canvas');
    c.width = c.height = N;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0, N, N);
    const px = g.getImageData(0, 0, N, N).data;
    const al = (x, y) => px[((Math.min(N - 1, Math.max(0, y)) * N) + Math.min(N - 1, Math.max(0, x))) * 4 + 3] / 255;
    const o = Math.max(1, Math.round(N * 0.03));
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = (y * N + x) * 4;
      const a = al(x, y) * 0.4 + (al(x + o, y) + al(x - o, y) + al(x, y + o) + al(x, y - o)) * 0.15;
      const lum = (px[i] * 0.3 + px[i + 1] * 0.5 + px[i + 2] * 0.2) / 255 * (px[i + 3] / 255);
      aAlt[y * N + x] = a * 0.55 + lum * 0.12;
    }
    geoLogo.attributes.aAlt.needsUpdate = true;
  }
  const carregarLogo = new Promise(res => {
    new THREE.TextureLoader().load(new URL('./conneck.webp', import.meta.url).href, (tx) => {
      tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
      try { alturasDaLogo(tx.image); } catch (e) { /* sem relevo */ }
      uLogo.uMapa.value = tx; renderer.initTexture(tx);
      logoPronto = true; precisa = true; res();
    }, undefined, () => res());
  });
  // Orbes da própria arte (maleta e capelo), de onde saem arcos para a rede
  const ORBES = [new V3((0.108 - 0.5) * LW, (0.767 - 0.5) * LH, 0.3), new V3((0.884 - 0.5) * LW, (0.733 - 0.5) * LH, 0.3)];
  const arestasLogo = [];
  [0, 1].forEach(o => {
    const alvo = new V3(ORBES[o].x * 1.1, ORBES[o].y, 0);
    const prox = nos.map((n, j) => [j, n.p.distanceTo(alvo)]).filter(x => x[0] > 2).sort((a, b) => a[1] - b[1]).slice(0, 2);
    prox.forEach(([j]) => arestasLogo.push({ o, b: j, d: novoRaio(R, { amp: 0.11, regen: 0.06, largura: 0.13, ramo: 0.3 }) }));
  });

  /* ---------- Poeira de luz ---------- */
  const NP = Math.round(260 * pf.particulas);
  const pp = new Float32Array(NP * 3);
  for (let i = 0; i < NP; i++) { pp[i * 3] = (R() - 0.5) * 30; pp[i * 3 + 1] = (R() - 0.5) * 18; pp[i * 3 + 2] = (R() - 0.5) * 14 - 2; }
  const geoP = new THREE.BufferGeometry(); geoP.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const poeira = new THREE.Points(geoP, new THREE.PointsMaterial({ map: brilho, color: 0x079fe8, size: 0.16, transparent: true, opacity: 0.55, depthWrite: false }));
  cena.add(poeira);

  /* ---------- Arestas ---------- */
  const arestas = [];
  const temAresta = (a, b) => arestas.some(e => (e.a === a && e.b === b) || (e.a === b && e.b === a));
  nos.forEach((n, i) => {
    const viz = nos.map((m, j) => [j, n.p.distanceTo(m.p)]).filter(x => x[0] !== i).sort((x, y) => x[1] - y[1]).slice(0, 2);
    viz.forEach(([j], k) => { if (!temAresta(i, j) && !((i < 3) && (j < 3))) arestas.push({ a: i, b: j, sec: k > 0, d: novoRaio(R, { amp: 0.09, regen: 0.12, largura: 0.11, ramo: 0.12 }), surto: 0, fase: R() * TAU }); });
  });
  const arestasJ = [
    { a: 0, b: 1, d: novoRaio(R, { amp: 0.08, regen: 0.07, largura: 0.2, ramo: 0.45, curva: 0.16 }) },
    { a: 1, b: 2, d: novoRaio(R, { amp: 0.08, regen: 0.07, largura: 0.2, ramo: 0.45, curva: 0.16 }) },
  ];
  const raiosCursor = [0, 1, 2, 3].map(() => novoRaio(R, { amp: 0.16, regen: 0.05, largura: 0.15, ramo: 0.5, curva: 0.1 }));
  const raioCursorDomo = novoRaio(R, { amp: 0.18, regen: 0.05, largura: 0.14, ramo: 0.5 });

  /* ---------- Cúpulas (uma por escola) ---------- */
  const NOMES = ['Escola A', 'Escola B', 'Escola C'];
  const CORES = ['#079fe8', '#0bb3d9', '#6d78f0'];
  const geoCasca = new THREE.SphereGeometry(1, pf.celular ? 36 : 56, pf.celular ? 16 : 24, 0, TAU, 0, Math.PI / 2);
  const geoAnel = new THREE.TorusGeometry(1, 0.022, 6, pf.celular ? 64 : 96);
  const geoChao = new THREE.CircleGeometry(1.25, 48);
  const domos = NOMES.map((nome, k) => {
    const g = new THREE.Group();
    const uni = { uCor: { value: new THREE.Color(CORES[k]) }, uOpac: { value: 0 }, uImpacto: { value: new V3(0, 100, 0) }, uTImpacto: { value: -10 }, uTempo };
    const casca = new THREE.Mesh(geoCasca, new THREE.ShaderMaterial({
      uniforms: uni, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: /* glsl */`
        varying vec3 vN; varying vec3 vV; varying vec3 vW; varying float vY;
        void main(){ vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; vY=position.y;
          vec4 mv=viewMatrix*w; vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: /* glsl */`
        uniform vec3 uCor; uniform float uOpac; uniform vec3 uImpacto; uniform float uTImpacto; uniform float uTempo;
        varying vec3 vN; varying vec3 vV; varying vec3 vW; varying float vY;
        void main(){
          vec3 n=normalize(vN); float nv=abs(dot(n,normalize(vV)));
          float fres=pow(1.0-nv,2.0);
          float idade=uTempo-uTImpacto;
          float dist=distance(vW,uImpacto);
          float onda=smoothstep(0.22,0.0,abs(dist-idade*3.2))*exp(-idade*2.2)*step(0.0,idade);
          float brilho=smoothstep(0.5,0.0,dist)*exp(-idade*6.0)*step(0.0,idade);
          float linhas=smoothstep(0.04,0.0,abs(fract(vY*6.0-uTempo*0.25)-0.5)-0.46)*0.12;
          vec3 cor=mix(vec3(1.0),uCor,0.45+fres*0.55);
          cor=mix(cor,vec3(0.52,0.9,1.0),clamp(onda+brilho,0.0,1.0));
          float a=(0.08+fres*0.62+linhas+onda*0.85+brilho*0.6)*uOpac;
          if(!gl_FrontFacing) a*=0.45;
          gl_FragColor=vec4(cor,clamp(a,0.0,1.0));
          #include <colorspace_fragment>
        }`,
    }));
    casca.renderOrder = 5;
    const anel = new THREE.Mesh(geoAnel, new THREE.MeshBasicMaterial({ color: CORES[k], transparent: true, opacity: 0 }));
    anel.rotation.x = Math.PI / 2;
    const chao = new THREE.Mesh(geoChao, new THREE.ShaderMaterial({
      uniforms: { uCor: uni.uCor, uOpac: uni.uOpac }, transparent: true, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: /* glsl */`uniform vec3 uCor; uniform float uOpac; varying vec2 vUv;
        void main(){ float d=distance(vUv,vec2(0.5))*2.0; float a=(smoothstep(1.0,0.2,d)*0.22+smoothstep(0.03,0.0,abs(d-0.8))*0.25)*uOpac;
          gl_FragColor=vec4(uCor,a);
          #include <colorspace_fragment>
        }`,
    }));
    chao.rotation.x = -Math.PI / 2; chao.position.y = -0.01;
    const c = document.createElement('canvas'); c.width = 512; c.height = 128;
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
    const pintar = () => {
      const g2 = c.getContext('2d'); g2.clearRect(0, 0, 512, 128);
      g2.fillStyle = '#ffffff'; g2.strokeStyle = CORES[k]; g2.lineWidth = 5;
      g2.beginPath(); g2.roundRect(60, 18, 392, 92, 46); g2.fill(); g2.stroke();
      g2.fillStyle = '#0b1424'; g2.font = '700 50px Sora, Inter, sans-serif'; g2.textAlign = 'center'; g2.textBaseline = 'middle';
      g2.fillText(nome, 256, 66); tx.needsUpdate = true;
    };
    pintar();
    if (document.fonts) document.fonts.load('700 50px Sora').then(pintar).catch(() => {});
    const rotulo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0 }));
    rotulo.renderOrder = 20;
    g.add(chao); g.add(casca); g.add(anel); g.add(rotulo);
    cena.add(g);
    return { g, casca, anel, chao, rotulo, uni, centro: new V3(), r: 1, prox: 0, membros: [] };
  });
  const arestasDomo = [];
  const desvioRaio = novoRaio(R, { amp: 0.14, regen: 0.05, largura: 0.17, ramo: 0.6, curva: 0.14 });
  const bloqueio = { ativo: false, n: null, H: new V3(), ini: 0 };
  let proxBloqueio = 0;

  /* ---------- Layout ---------- */
  let L = null;
  const tmp = new V3(), tmp2 = new V3(), tmp3 = new V3();
  function layout() {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    if (L && L.w === w && L.h === h) return;
    const mudouModo = !L || L.movel !== (w < 760);
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    uEscalaPonto.value = h * renderer.getPixelRatio() / (2 * Math.tan(THREE.MathUtils.degToRad(19)));
    const movel = w < 760;
    L = movel ? {
      movel, centro: new V3(0, 2.3, 0), esc: new V3(0.5, 0.6, 0.55), logoEsc: 0.62,
      domos: [new V3(0, -0.15, 0), new V3(0, -2.55, 0), new V3(0, -4.95, 0)], domoR: 0.98,
      camD: new V3(0, 2.0, 17.5), alvoD: new V3(0, 0.6, 0), nNos: Math.min(17, TOTAL), w, h,
    } : {
      movel, centro: new V3(3.7, -0.1, 0), esc: new V3(0.95, 1.0, 1.0), logoEsc: 1.04,
      domos: [new V3(-4.7, -1.7, 0.4), new V3(0, -1.7, -0.6), new V3(4.7, -1.7, 0.4)], domoR: 2.05,
      camD: new V3(0, 3.4, 17.5), alvoD: new V3(0, 0.35, 0), nNos: TOTAL, w, h,
    };
    if (mudouModo) {
      nos.forEach((n, i) => {
        n.ativo = i < L.nNos;
        const a = R() * TAU, rr = (0.15 + R() * 0.5) * L.domoR, y = (0.18 + R() * 0.38) * L.domoR;
        n.pd.set(Math.cos(a) * rr, y, Math.sin(a) * rr);
        n.angD = a;
      });
      arestasDomo.length = 0;
      for (let k = 0; k < 3; k++) {
        const grupo = nos.filter(n => n.ativo && n.domo === k);
        domos[k].membros = grupo;
        grupo.forEach((n, i) => {
          const m = grupo[(i + 1) % grupo.length];
          if (m !== n) arestasDomo.push({ a: n, b: m, d: novoRaio(R, { amp: 0.12, regen: 0.09, largura: 0.09, ramo: 0.15 }), fase: R() * TAU });
        });
      }
    } else {
      nos.forEach(n => { n.pd.multiplyScalar(L.domoR / (n.pdR || L.domoR)); });
    }
    nos.forEach(n => { n.pdR = L.domoR; });
    domos.forEach((d, k) => { d.centro.copy(L.domos[k]); d.r = L.domoR; });
    precisa = true;
  }

  /* ---------- Níveis do governador ---------- */
  // 0 = completo · 1 = sem halos e metade da poeira · 2 = sem ramos e faíscas, arestas secundárias ocultas
  // 3 = sem poeira, sem brilho do cursor e sem a varredura holográfica da logo
  let nivel = 0;
  function aplicarNivel(n) {
    nivel = n;
    raios.semRamos = n >= 2;
    poeira.visible = n < 3;
    geoP.setDrawRange(0, n >= 1 ? Math.floor(NP / 2) : NP);
    precisa = true;
  }

  /* ---------- Estado suavizado ---------- */
  const s = { heroi: 0, jornada: 0, domos: 0, mx: 0, my: 0 };
  let rot = 0, capt = null, alvoR = 0, choque = 0, ultimo = performance.now(), tempo = 0;
  let proxSurto = 0, precisa = true;
  const mouseNdc = new THREE.Vector2(), ray = new THREE.Raycaster(), plano = new THREE.Plane();
  const C = new V3(), mat4 = new THREE.Matrix4();
  const curva = new THREE.CatmullRomCurve3([new V3(), new V3(), new V3(), new V3()], false, 'centripetal');
  const Pk = [new V3(), new V3(), new V3(), new V3()], Tk = [new V3(), new V3(), new V3(), new V3()];
  const camPos = new V3(), camAlvo = new V3();
  const cand = [null, null, null, null], candD = [0, 0, 0, 0];
  const MAPA = [[0, 0], [0.1, 1], [0.3, 1], [0.42, 2], [0.62, 2], [0.74, 3], [1, 3]];
  const ANG = [-0.32, 0.18, 0.34];

  function mapaJornada(p) {
    for (let i = 0; i < MAPA.length - 1; i++) {
      const x0 = MAPA[i][0], y0 = MAPA[i][1], x1 = MAPA[i + 1][0], y1 = MAPA[i + 1][1];
      if (p <= x1) return lerp(y0, y1, sstep(x0, x1, p));
    }
    return 3;
  }

  function posNo(n, morph, out) {
    const c = Math.cos(rot), sn = Math.sin(rot);
    const bob = congelado ? 0 : Math.sin(tempo * 0.9 + n.fase) * 0.12;
    const lx = n.p.x * c + n.p.z * sn, lz = -n.p.x * sn + n.p.z * c, ly = n.p.y + bob;
    out.set(L.centro.x + lx * L.esc.x, L.centro.y + ly * L.esc.y, L.centro.z + lz * L.esc.z);
    if (morph > 0) {
      const d = domos[n.domo];
      const a = n.angD + (congelado ? 0 : tempo * 0.22);
      const rr = Math.hypot(n.pd.x, n.pd.z);
      tmp3.set(d.centro.x + Math.cos(a) * rr, d.centro.y + n.pd.y + bob * 0.4, d.centro.z + Math.sin(a) * rr);
      out.lerp(tmp3, morph);
    }
    return out;
  }

  const gov = congelado ? null : criarGovernador(renderer, {
    niveis: 3, aoMudarNivel: aplicarNivel,
    aoMudarDpr: () => { uEscalaPonto.value = canvas.clientHeight * renderer.getPixelRatio() / (2 * Math.tan(THREE.MathUtils.degToRad(19))); },
  });

  // Laço: só roda com a cena visível (opacidade > 0 e aba visível)
  let visivel = true, laco = false;
  function deveRodar() { return visivel && !estado.coberto && (estado.opacidade ?? 1) > 0.001; }
  function acordar() {
    const v = deveRodar();
    if (v && !laco) { laco = true; ultimo = performance.now(); renderer.setAnimationLoop(quadro); }
    else if (!v && laco) { laco = false; renderer.setAnimationLoop(null); if (gov) gov.pausar(); }
  }
  quandoVisivel(canvas, v => { visivel = v; acordar(); });

  // Último recurso: se mesmo no nível máximo os quadros seguem lentos, desenha em meia taxa
  // (30 por segundo estáveis em vez de travadas) e testa a taxa cheia a cada 5 s.
  let meiaTaxa = false, impar = false, lentoDesde = 0, proxSonda = 0, fimSonda = 0;
  function quadro(agora) {
    if (!deveRodar()) { acordar(); return; }
    const mudou = Math.abs(s.heroi - estado.heroSaida) + Math.abs(s.jornada - estado.jornada) + Math.abs(s.domos - estado.domos) > 0.0005;
    if (congelado && !mudou && !precisa) { ultimo = agora; return; }
    const sondando = agora < fimSonda;
    if (meiaTaxa && !sondando) { impar = !impar; if (impar) return; }
    const dt = Math.min(0.05, (agora - ultimo) / 1000); ultimo = agora;
    precisa = false;
    desenharQuadro(dt);
    if (!gov) return;
    gov.quadro(agora);
    const fps = window.__ckDesempenho ? window.__ckDesempenho.fps : 60;
    if (!meiaTaxa) {
      if (gov.nivel >= 3 && fps < 26) { if (!lentoDesde) lentoDesde = agora; else if (agora - lentoDesde > 1500) { meiaTaxa = true; proxSonda = agora + 5000; } }
      else lentoDesde = 0;
    } else if (!sondando && fimSonda && agora >= fimSonda) {
      fimSonda = 0;
      if (fps > 42) { meiaTaxa = false; lentoDesde = 0; } else proxSonda = agora + 5000;
    } else if (!sondando && agora > proxSonda) fimSonda = agora + 1200;
  }

  function desenharQuadro(dt) {
    if (!congelado) tempo += dt;
    uTempo.value = tempo; raios.uniforms.uTempo.value = tempo;

    const k = congelado ? 1 : 1 - Math.pow(0.0009, dt);
    s.heroi = lerp(s.heroi, estado.heroSaida, k);
    s.jornada = lerp(s.jornada, estado.jornada, k);
    s.domos = lerp(s.domos, estado.domos, k);
    const ka = congelado ? 0 : 1 - Math.pow(0.02, dt);
    s.mx = lerp(s.mx, estado.mouse.x, ka); s.my = lerp(s.my, estado.mouse.y, ka);

    // Rotação da rede: livre no topo, alinhada na jornada
    const freeze = Math.max(sstep(0, 0.1, s.jornada), sstep(0.35, 1, s.heroi), s.domos > 0 ? 1 : 0);
    if (freeze <= 0.0001) { if (!congelado) rot += dt * 0.075; capt = null; }
    else { if (capt === null) { capt = rot; alvoR = Math.round(rot / TAU) * TAU; } rot = lerp(capt, alvoR, freeze); }

    const morph = sstep(0.12, 0.55, s.domos);
    const u = mapaJornada(s.jornada);
    for (let i = 0; i < TOTAL; i++) posNo(nos[i], morph, nos[i].mundo);

    // Câmera
    const fovT = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    Pk[0].set(s.mx * 0.7, s.my * 0.45 + (L.movel ? 0.4 : 0), 16); Tk[0].set(0, 0, 0);
    for (let j = 0; j < 3; j++) {
      const n = nos[j], rr = n.r * Math.max(L.esc.x, L.esc.y);
      const dJ = rr * (L.movel ? 9.5 : 8.2);
      const hh = dJ * fovT;
      if (L.movel) Tk[j + 1].copy(n.mundo).add(tmp.set(0, -hh * 0.42, 0));
      else Tk[j + 1].copy(n.mundo).add(tmp.set(-hh * camera.aspect * 0.36, 0, 0));
      Pk[j + 1].copy(Tk[j + 1]).add(tmp.set(Math.sin(ANG[j]) * dJ, dJ * 0.1, Math.cos(ANG[j]) * dJ));
      Pk[j + 1].x += s.mx * 0.12; Pk[j + 1].y += s.my * 0.08;
    }
    for (let i = 0; i < 4; i++) curva.points[i].copy(Pk[i]);
    curva.getPoint(Math.min(u / 3, 1), camPos);
    const i0 = Math.min(2, Math.floor(u)), fr = sstep(0, 1, u - i0);
    camAlvo.lerpVectors(Tk[i0], Tk[Math.min(3, i0 + 1)], fr);
    if (s.domos > 0) {
      const dd = sstep(0, 0.42, s.domos);
      tmp.copy(L.camD); tmp.x += s.mx * 0.6; tmp.y += s.my * 0.3;
      camPos.lerp(tmp, dd); camAlvo.lerp(L.alvoD, dd);
    }
    camera.position.copy(camPos); camera.lookAt(camAlvo);
    camera.updateMatrixWorld();

    // Logo
    const logoVis = 1 - sstep(0.05, 0.6, s.heroi);
    uLogo.uOpac.value = logoPronto ? logoVis * (estado.logoVisivel ?? 1) : 0;
    logo.visible = uLogo.uOpac.value > 0.01;
    logo.position.copy(L.centro); logo.position.z += 0.4 - s.heroi * 3;
    logo.scale.setScalar(L.logoEsc);
    logo.rotation.set(-s.my * 0.2, s.mx * 0.3 + (congelado ? 0 : Math.sin(tempo * 0.5) * 0.05), 0);
    uLogo.uLuz.value.set(s.mx, s.my);
    choque *= Math.pow(0.04, dt); uLogo.uChoque.value = choque;
    uLogo.uVarre.value = nivel >= 3 ? 0.95 : tempo * 0.11; // nível 3: sem varredura
    logo.updateMatrixWorld();

    // Mouse: ponto de energia
    mouseNdc.set(estado.mouse.x, estado.mouse.y);
    ray.setFromCamera(mouseNdc, camera);
    camera.getWorldDirection(tmp);
    tmp2.copy(camAlvo).addScaledVector(tmp, -1.5);
    plano.setFromNormalAndCoplanarPoint(tmp.negate(), tmp2);
    const temC = ray.ray.intersectPlane(plano, C);
    const cursorAtivo = (estado.mouse.ativo ? 1 : 0) * (temC ? 1 : 0) * (1 - sstep(0.02, 0.08, s.jornada)) * (1 - sstep(0.3, 0.7, s.heroi) * (1 - sstep(0.5, 0.7, s.domos)));

    raios.inicio(camera, tempo);

    if (!congelado && tempo > proxSurto && arestas.length) { proxSurto = tempo + 0.35 + R() * 0.7; arestas[Math.floor(R() * arestas.length)].surto = 1; }

    const fadeRede = 1 - morph;
    const dimJ = 1 - 0.55 * sstep(0.02, 0.12, s.jornada) * (1 - sstep(0.85, 1, s.domos));
    const decai = Math.pow(0.08, dt);
    for (let i = 0; i < TOTAL; i++) nos[i].energia *= decai;

    // Energia vinda do cursor (até 4 nós mais próximos na tela, sem alocar)
    let somaCursor = 0;
    if (cursorAtivo > 0 && morph < 0.5) {
      const w = L.w, h = L.h;
      const mx = (estado.mouse.x * 0.5 + 0.5) * w, my = (-estado.mouse.y * 0.5 + 0.5) * h;
      const lim = L.movel ? 150 : 230;
      for (let q = 0; q < 4; q++) { cand[q] = null; candD[q] = lim; }
      for (let i = 0; i < TOTAL; i++) {
        const n = nos[i]; if (!n.ativo) continue;
        tmp.copy(n.mundo).project(camera);
        if (tmp.z >= 1) continue;
        const d = Math.hypot((tmp.x * 0.5 + 0.5) * w - mx, (-tmp.y * 0.5 + 0.5) * h - my);
        for (let q = 0; q < 4; q++) {
          if (d < candD[q]) {
            for (let z = 3; z > q; z--) { cand[z] = cand[z - 1]; candD[z] = candD[z - 1]; }
            cand[q] = n; candD[q] = d; break;
          }
        }
      }
      for (let q = 0; q < 4; q++) {
        const n = cand[q]; if (!n) break;
        const I = Math.pow(1 - candD[q] / lim, 0.6) * cursorAtivo * (1 - morph * 2);
        n.energia = Math.max(n.energia, I);
        raios.desenhar(raiosCursor[q], n.mundo, C, I);
        somaCursor += I;
      }
    }
    // Cursor contra o vidro das cúpulas
    if (cursorAtivo > 0 && morph > 0.6) {
      let melhor = null, md = 1e9;
      for (let k2 = 0; k2 < 3; k2++) { const dist = domos[k2].centro.distanceTo(C); if (dist < md) { md = dist; melhor = domos[k2]; } }
      if (melhor && md < melhor.r * 2.6 && md > melhor.r * 1.05) {
        tmp.subVectors(C, melhor.centro); tmp.y = Math.max(tmp.y, melhor.r * 0.25); tmp.normalize();
        tmp2.copy(melhor.centro).addScaledVector(tmp, melhor.r);
        const I = (1 - md / (melhor.r * 2.6)) * cursorAtivo;
        raios.desenhar(raioCursorDomo, C, tmp2, Math.min(1, I * 1.6));
        somaCursor += I;
        if (!congelado && tempo > melhor.prox) { melhor.prox = tempo + 0.45; melhor.uni.uImpacto.value.copy(tmp2); melhor.uni.uTImpacto.value = tempo; raios.faisca(tmp2, 2, melhor.r * 0.25, 0.8, 0.14); }
      }
    }

    // Arestas da rede
    for (let i = 0; i < arestas.length; i++) {
      const e = arestas[i];
      const a = nos[e.a], b = nos[e.b];
      if (!a.ativo || !b.ativo || (e.sec && nivel >= 2)) continue;
      e.surto *= Math.pow(0.12, dt);
      const base = congelado ? 0.5 : 0.34 + 0.12 * Math.sin(tempo * 1.4 + e.fase);
      const I = (base + e.surto * 0.75) * fadeRede * dimJ;
      if (e.surto > 0.3) { a.energia = Math.max(a.energia, e.surto * 0.6); b.energia = Math.max(b.energia, e.surto * 0.6); }
      raios.desenhar(e.d, a.mundo, b.mundo, I);
    }
    // Caminho do estudante
    for (let i = 0; i < 2; i++) {
      const e = arestasJ[i];
      const liga = sstep(i + 0.55, i + 1, u);
      raios.desenhar(e.d, nos[e.a].mundo, nos[e.b].mundo, (0.42 + 0.58 * liga) * fadeRede * (s.jornada > 0.01 ? 1 : 0.85));
    }
    // Arcos saindo das orbes da logo
    if (logo.visible) for (let i = 0; i < arestasLogo.length; i++) {
      const e = arestasLogo[i];
      tmp.copy(ORBES[e.o]); logo.localToWorld(tmp);
      raios.desenhar(e.d, tmp, nos[e.b].mundo, (0.55 + choque * 0.45) * uLogo.uOpac.value * fadeRede);
    }
    for (let j = 0; j < 3; j++) {
      const perto = 1 - sstep(0.15, 0.5, Math.abs(u - (j + 1)));
      nos[j].energia = Math.max(nos[j].energia, perto * (s.jornada > 0.01 ? 1 : 0));
    }

    // Cúpulas
    const apar = sstep(0.28, 0.62, s.domos);
    for (let k2 = 0; k2 < 3; k2++) {
      const d = domos[k2];
      d.g.visible = apar > 0.01;
      if (!d.g.visible) continue;
      d.g.position.copy(d.centro);
      const e = d.r * (0.6 + 0.4 * apar);
      d.casca.scale.setScalar(e); d.anel.scale.setScalar(e); d.chao.scale.setScalar(e);
      d.uni.uOpac.value = apar;
      d.anel.material.opacity = 0.85 * apar;
      d.rotulo.material.opacity = apar;
      d.rotulo.position.set(0, -d.r * 0.34 - 0.25, d.r * 0.7);
      const lr = L.movel ? 1.55 : 2.3;
      d.rotulo.scale.set(lr, lr / 4, 1);
    }
    if (apar > 0.01) {
      const fd = sstep(0.45, 0.8, s.domos);
      for (let i = 0; i < arestasDomo.length; i++) {
        const e = arestasDomo[i];
        raios.desenhar(e.d, e.a.mundo, e.b.mundo, (congelado ? 0.6 : 0.42 + 0.18 * Math.sin(tempo * 1.7 + e.fase)) * fd);
      }
      // Tentativa de atravessar o vidro: o arco bate e volta
      if (!congelado && s.domos > 0.6 && tempo > proxBloqueio) {
        proxBloqueio = tempo + 1.1 + R() * 0.9;
        const ka2 = Math.floor(R() * 3), kb = ka2 === 1 ? (R() < 0.5 ? 0 : 2) : 1;
        const origem = domos[ka2].membros;
        if (origem.length) {
          const da = domos[ka2], db = domos[kb];
          tmp.subVectors(db.centro, da.centro).normalize(); tmp.y += 0.55; tmp.normalize();
          bloqueio.H.copy(da.centro).addScaledVector(tmp, da.r);
          bloqueio.n = origem[Math.floor(R() * origem.length)]; bloqueio.ini = tempo; bloqueio.ativo = true;
          da.uni.uImpacto.value.copy(bloqueio.H); da.uni.uTImpacto.value = tempo + 0.08;
          raios.faisca(bloqueio.H, 4, da.r * 0.22, 0.9, 0.22);
        }
      }
      if (bloqueio.ativo) {
        const idade = tempo - bloqueio.ini;
        const I = idade < 0.08 ? idade / 0.08 : Math.max(0, 1 - (idade - 0.08) / 0.3);
        if (I <= 0) bloqueio.ativo = false; else raios.desenhar(desvioRaio, bloqueio.n.mundo, bloqueio.H, I);
      }
    }

    // Cristais instanciados, ordenados do fundo para a frente
    const ve = camera.matrixWorldInverse.elements;
    let visiveis = 0;
    for (let i = 0; i < TOTAL; i++) {
      const n = nos[i];
      n.profundidade = ve[2] * n.mundo.x + ve[6] * n.mundo.y + ve[10] * n.mundo.z + ve[14];
      n.escala = n.ativo ? n.r * ((L.esc.x + L.esc.y) / 2) * lerp(1, L.movel ? 0.52 : 0.5, morph) * (1 + n.energia * 0.12) : 0;
    }
    ordem.sort(porProfundidade);
    for (let k2 = 0; k2 < TOTAL; k2++) {
      const n = nos[ordem[k2]];
      if (!n.ativo) continue;
      mat4.makeScale(n.escala, n.escala, n.escala); mat4.setPosition(n.mundo);
      cristais.setMatrixAt(visiveis, mat4);
      aIcone.array[visiveis] = n.tipo;
      aEnergia.array[visiveis] = Math.min(1, n.energia + choque * 0.6);
      // halo
      const h3 = visiveis * 3;
      bPos[h3] = n.mundo.x; bPos[h3 + 1] = n.mundo.y; bPos[h3 + 2] = n.mundo.z;
      bAlfa[visiveis] = nivel >= 1 ? n.energia * 0.35 : 0.16 + n.energia * 0.4;
      bTam[visiveis] = bAlfa[visiveis] > 0.02 ? n.escala * (3.2 + n.energia * 2.2) : 0; // invisível: nem rasteriza
      visiveis++;
    }
    cristais.count = visiveis;
    cristais.instanceMatrix.needsUpdate = true; aIcone.needsUpdate = true; aEnergia.needsUpdate = true;
    // brilho do cursor (dois pontos extras no fim)
    const se = nivel >= 3 ? 0 : Math.min(1, somaCursor);
    for (let q = 0; q < 2; q++) {
      const j = visiveis + q;
      bPos[j * 3] = C.x; bPos[j * 3 + 1] = C.y; bPos[j * 3 + 2] = C.z;
      bTam[j] = se > 0.02 ? (q === 0 ? 1.6 + se * 1.2 : 0.45 + se * 0.25) : 0;
      bAlfa[j] = (q === 0 ? 0.55 : 0.7) * se;
      bCor[j] = q;
    }
    geoB.setDrawRange(0, visiveis + 2);
    geoB.attributes.aCor.needsUpdate = true;
    aBPos.needsUpdate = true; aBTam.needsUpdate = true; aBAlfa.needsUpdate = true;

    poeira.rotation.y = congelado ? 0 : tempo * 0.01;
    poeira.material.opacity = 0.5 * (1 - morph * 0.5);

    raios.fim();
    renderer.render(cena, camera);
  }

  layout();
  let resizeId = 0;
  window.addEventListener('resize', () => { cancelAnimationFrame(resizeId); resizeId = requestAnimationFrame(() => { layout(); precisa = true; }); });

  // Compila todos os programas (incluindo as cúpulas, ainda ocultas) e desenha um quadro antes de mostrar
  domos.forEach(d => { d.g.visible = true; });
  try { renderer.compile(cena, camera); } catch (e) { /* segue */ }
  desenharQuadro(0);
  acordar();

  return {
    // espera a textura da logo (no máximo 1,5 s)
    pronto: Promise.race([carregarLogo, new Promise(r => setTimeout(r, 1500))]).then(() => { precisa = true; }),
    logoRect() {
      desenharQuadro(0); logo.updateMatrixWorld();
      const w = L.w, h = L.h;
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      for (let i = 0; i < 4; i++) {
        tmp.set((i % 2 ? 0.5 : -0.5) * LW, (i < 2 ? -0.5 : 0.5) * LH, 0); logo.localToWorld(tmp); tmp.project(camera);
        const sx = (tmp.x * 0.5 + 0.5) * w, sy = (-tmp.y * 0.5 + 0.5) * h;
        x0 = Math.min(x0, sx); y0 = Math.min(y0, sy); x1 = Math.max(x1, sx); y1 = Math.max(y1, sy);
      }
      return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    },
    choque() {
      choque = 1; precisa = true;
      tmp2.copy(L.centro); tmp2.z += 0.8;
      if (!congelado) raios.faisca(tmp2, 9, 3.2 * L.logoEsc, 1, 0.5);
    },
    marcar() { precisa = true; },
    acordar,
  };
}
