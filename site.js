const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const lis = (itens) => itens.map((i) => `<li>${esc(i)}</li>`).join("");
const limitar = (v) => Math.max(0, Math.min(1, v));
const calmo = matchMedia("(prefers-reduced-motion: reduce)");
const temMouse = matchMedia("(hover: hover) and (pointer: fine)").matches;

// ---------- Idioma ----------
let idioma = new URLSearchParams(location.search).get("lang");
try {
  if (CONTEUDO[idioma]) localStorage.setItem("idioma", idioma);
  else idioma = localStorage.getItem("idioma");
} catch { /* armazenamento bloqueado: segue sem lembrar */ }
if (!CONTEUDO[idioma]) idioma = "pt";
const SITE = CONTEUDO[idioma], UI = SITE.ui;
document.documentElement.lang = idioma === "pt" ? "pt-BR" : idioma;
document.title = `${SITE.nome} · ${SITE.cargo}`;
$(`.idioma [href="?lang=${idioma}"]`).setAttribute("aria-current", "true");
$$(".idioma a").forEach((a) => (a.onclick = () => { a.href = a.getAttribute("href").split("#")[0] + location.hash; }));

// ---------- Conteúdo ----------
$$("[data-t]").forEach((el) => (el.textContent = SITE[el.dataset.t]));
$$("[data-ui]").forEach((el) => (el.textContent = UI[el.dataset.ui]));

$("#lista-ofereco").innerHTML = SITE.ofereco.map((o) => `<div><h3>${esc(o.titulo)}</h3><p>${esc(o.texto)}</p></div>`).join("");
$("#lista-projetos").innerHTML = SITE.projetos.map((p) => `
  <article class="projeto" data-forma="${esc(p.forma)}"><div class="wrap">
    <h3 style="font-size:clamp(2rem,4.5vw,3.1rem)">${esc(p.nome)}</h3>
    ${p.link ? `<a class="link" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.link.replace(/^https?:\/\//, ""))} ↗</a>` : ""}
    <p class="desc">${esc(p.resumo)}</p>
    <p class="mono">${esc(p.papel)}</p>
    ${p.numero ? `<p class="numero"><b>${esc(p.numero)}</b> ${esc(p.numeroTexto)}</p>` : `<p style="height:24px"></p>`}
    <ul class="pontos">${lis(p.pontos)}</ul>
    <ul class="tags">${lis(p.tecnologias)}</ul>
  </div></article>`).join("");
$("#cartoes").innerHTML = SITE.independentes.map((p) => `
  <article><p class="mono">${esc(p.tipo)}</p><h3>${esc(p.nome)}</h3><p>${esc(p.texto)}</p>
  ${p.links.length ? `<p class="links">${p.links.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${esc(`${p.nome}: ${n}`)}">${esc(n)} ↗</a>`).join("")}</p>` : ""}</article>`).join("");
$("#trilho").innerHTML = SITE.experiencia.map((e) => `
  <li><p class="periodo">${esc(e.periodo)}</p><h3>${esc(e.cargo)} <span>· ${esc(e.empresa)}</span></h3><ul class="pontos">${lis(e.pontos)}</ul></li>`).join("");
const linhas = (l) => l.map((f) => `<li>${esc(f.titulo)}<span>${esc(f.detalhe)}</span></li>`).join("");
$("#lista-formacao").innerHTML = linhas(SITE.formacao);
$("#lista-cursos").innerHTML = linhas(SITE.cursos);
$("#lista-idiomas").innerHTML = linhas(SITE.idiomas);
$("#grupos").innerHTML = SITE.skills.map((s, i) => `<details name="grupos"${i ? "" : " open"}><summary><span>0${i + 1}</span>${esc(s.grupo)}</summary><p>${esc(s.texto)}</p></details>`).join("");
$("#orbita").innerHTML = SITE.skills.map((s, g) => s.itens.map((i) => `<li data-g="${g}">${esc(i)}</li>`).join("")).join("");

const c = CONTATO;
$("#email").textContent = c.email;
$("#email").href = `mailto:${c.email}`;
$("#links").innerHTML = `<a class="botao cheio" href="mailto:${esc(c.email)}">${esc(UI.enviar)}</a><button class="botao" id="copiar" type="button">${esc(UI.copiar)}</button>`
  + [["LinkedIn", c.linkedin], ["GitHub", c.github]].filter((l) => l[1]).map(([n, u]) => `<a class="botao" href="${esc(u)}" target="_blank" rel="noopener">${n} ↗</a>`).join("");
$("#copiar").onclick = async () => {
  try { await navigator.clipboard.writeText(c.email); $("#aviso").textContent = UI.copiado; }
  catch { $("#aviso").textContent = UI.erroCopia; }
};

// Títulos entram palavra por palavra
if (!calmo.matches) {
  const vigia = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); vigia.unobserve(e.target); } }));
  $$("h1, h2").forEach((h) => {
    h.innerHTML = h.textContent.split(" ").map((p, i) => `<span class="palavra" style="--i:${i}">${esc(p)}</span>`).join(" ");
    h.classList.add("anima"); vigia.observe(h);
  });
}

// ---------- Medidas: pilha de projetos e linha do tempo ----------
const exp = $("#experiencia"), trilho = $("#trilho"), paineis = $$(".projeto");
let L = 0, A = 0, percurso = 0, pilha = false;
function medir() {
  L = document.documentElement.clientWidth; A = innerHeight;
  const amplo = innerWidth > 900 && !calmo.matches;
  // Só empilha se todos os projetos couberem na tela
  pilha = amplo && paineis.every((p) => p.offsetHeight <= A + 2);
  $("#lista-projetos").classList.toggle("pilha", pilha);
  if (!pilha) paineis.forEach((p) => (p.style.transform = p.style.opacity = ""));

  exp.classList.remove("horizontal");
  exp.style.height = trilho.style.transform = "";
  percurso = 0;
  if (!amplo) return;
  exp.classList.add("horizontal");
  if (trilho.offsetTop + trilho.offsetHeight > A - 20) return exp.classList.remove("horizontal");
  percurso = Math.max(0, trilho.scrollWidth - L);
  exp.style.height = `${A + percurso}px`;
}

// ---------- Partículas (WebGL) ----------
const N = innerWidth <= 760 ? 6000 : 16000;
const rnd = (a = 1) => (Math.random() - 0.5) * 2 * a;
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.2832 * Math.random());
const sorteio = (l) => l[Math.floor(Math.random() * l.length)];

// Cada forma devolve [x, y, z, destaque]; y cresce para baixo
const desenhos = {
  esfera(t, i) {
    if (Math.random() < 0.35) return [gauss() * 0.28, gauss() * 0.28, gauss() * 0.28, Math.random() < 0.02 ? 1 : 0];
    const y = 1 - 2 * t, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    return [Math.cos(a) * r, y, Math.sin(a) * r, Math.random() < 0.006 ? 1 : 0];
  },
  // Um celular com a tela do app e uma notificação acesa
  celular(t) {
    const w = 0.52, h = 1.02;
    if (t < 0.45) {
      const q = Math.random() * (w + h), lado = Math.random() < 0.5 ? -1 : 1;
      const [x, y] = q < w ? [rnd(w - 0.06), lado * h] : [lado * w, rnd(h - 0.06)];
      return [x + gauss() * 0.008, y + gauss() * 0.008, rnd(0.07), 0];
    }
    if (t < 0.6) return [rnd(0.44), -0.62 + rnd(0.11), 0.3 + rnd(0.01), 1];
    if (t < 0.93) {
      const l = Math.floor(Math.random() * 5), y = -0.28 + l * 0.25;
      return Math.random() < 0.3 ? [-0.36 + rnd(0.07), y + rnd(0.07), 0.05, 0] : [-0.2 + Math.random() * (l % 2 ? 0.46 : 0.6), y + (Math.random() < 0.5 ? -0.035 : 0.04) + rnd(0.012), 0.05, 0];
    }
    return [gauss() * 0.7, gauss() * 0.7, gauss() * 0.5, 0];
  },
  // Um tabuleiro 9 por 9, com algumas peças em destaque
  grade() {
    const cx = Math.floor(Math.random() * 9), cy = Math.floor(Math.random() * 9);
    const aceso = (cx * 7 + cy * 5) % 13 === 0;
    return [(cx - 4) * 0.22 + rnd(0.075), (cy - 4) * 0.22 + rnd(0.075), (aceso ? 0.35 : 0) + rnd(0.02), aceso ? 1 : 0];
  },
  // Vários caminhos entram, o orquestrador resolve, uma entrega sai
  fluxo(t) {
    if (t < 0.2) return [gauss() * 0.11, gauss() * 0.11, gauss() * 0.11, 1];
    if (t < 0.36) return [Math.random() * 1.25, gauss() * 0.018, gauss() * 0.018, 0];
    if (t < 0.46) return [1.25 + gauss() * 0.07, gauss() * 0.07, gauss() * 0.07, 0];
    const f = Math.floor(Math.random() * 6), y0 = (f - 2.5) * 0.36, z0 = Math.sin(f * 2) * 0.4;
    if (Math.random() < 0.3) return [-1.25 + gauss() * 0.055, y0 + gauss() * 0.055, z0 + gauss() * 0.055, 0];
    const u = Math.random(), s = u * u * (3 - 2 * u);
    return [-1.25 * (1 - u), y0 * (1 - s) + gauss() * 0.01, z0 * (1 - s) + gauss() * 0.01, 0];
  },
  // Uma fita com um nó para cada experiência; o atual fica aceso
  onda(t) {
    const curva = (u) => [u * 4.8 - 2.4, Math.sin(u * 6) * 0.2, Math.cos(u * 5) * 0.3], n = SITE.experiencia.length;
    if (t < 0.7) { const u = Math.random(), v = rnd(0.16), p = curva(u); return [p[0], p[1] + Math.cos(u * 5) * v, p[2] + Math.sin(u * 5) * v, 0]; }
    const k = Math.floor(Math.random() * n), p = curva(0.12 + (k * 0.76) / Math.max(1, n - 1));
    return [p[0] + gauss() * 0.06, p[1] + gauss() * 0.06, p[2] + gauss() * 0.06, k ? 0 : 1];
  },
};
function desenharIniciais() {
  const o = document.createElement("canvas"); o.width = 60; o.height = 30;
  const x = o.getContext("2d", { willReadFrequently: true });
  x.font = "800 27px 'Bricolage Grotesque', sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
  x.fillText(SITE.iniciais, 30, 16, 58);
  const d = x.getImageData(0, 0, 60, 30).data, blocos = [];
  for (let i = 0; i < 1800; i++) if (d[i * 4 + 3] > 110) blocos.push([(i % 60) - 29.5, Math.floor(i / 60) - 14.5]);
  // Blocos quadrados, como pixel art
  return () => {
    if (!blocos.length || Math.random() < 0.06) return [gauss() * 0.9, gauss() * 0.6, gauss() * 0.2, 0];
    const b = sorteio(blocos);
    return [(b[0] + rnd(0.4)) / 17, (b[1] + rnd(0.4)) / 17, rnd(0.05), (b[0] - b[1]) % 9 === 0 ? 1 : 0];
  };
}

const capitulos = $$("[data-forma]"), apagar = $$("[data-apagar]");
const ordem = ["esfera", ...capitulos.map((s) => s.dataset.forma)];
const tela = $("#particulas");
const gl = tela.getContext("webgl", { alpha: false, antialias: false });
const css = getComputedStyle(document.documentElement);
const cor = (v) => css.getPropertyValue(v).trim().match(/[0-9a-f]{2}/gi).map((h) => parseInt(h, 16) / 255);
let prog, uni = {}, buffers = [], bufR;

function preencher(k, f) {
  const d = new Float32Array(N * 4);
  // Ordem embaralhada: as partículas voam em enxame, não em bloco
  const idx = Uint32Array.from({ length: N }, (_, i) => i);
  for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  for (let i = 0; i < N; i++) d.set(f(i / N, i), idx[i] * 4);
  buffers[k] ??= gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffers[k]); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
}
function prepararGL() {
  const shader = (tipo, src) => { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, `
    attribute vec4 a, b; attribute float r;
    uniform float t, giroA, giroB, escala, tempo, forca, dpr, onda;
    uniform vec2 res, centro, mouse, clique;
    uniform vec3 aco, destaque;
    varying vec4 v;
    vec3 girar(vec3 p, float g) { float c = cos(g), s = sin(g); return vec3(p.x*c + p.z*s, p.y, p.z*c - p.x*s); }
    void main() {
      float m = smoothstep(0., 1., clamp(t * 1.7 - r * .7, 0., 1.));
      vec3 p = mix(girar(a.xyz, giroA), girar(b.xyz, giroB), m);
      p += sin(m * 3.1416) * .22 * vec3(sin(r * 91. + tempo), cos(r * 57. + tempo), sin(r * 133.));
      p += .007 * vec3(sin(tempo * .9 + r * 60.), cos(tempo * .8 + r * 80.), 0.);
      p.y += p.z * .12;
      float f = 3. / (3. - p.z);
      vec2 s = centro + p.xy * escala * f;
      vec2 d = s - mouse; float l = length(d) + .01;
      s += d / l * 30. * exp(-l * l / 7000.);
      d = s - clique; l = length(d) + .01;
      s += d / l * 26. * exp(-pow((l - onda * 620.) / 50., 2.)) * exp(-onda * 2.2);
      gl_Position = vec4(s.x / res.x * 2. - 1., 1. - s.y / res.y * 2., 0., 1.);
      float q = mix(a.w, b.w, m);
      gl_PointSize = dpr * (1.15 + .5 * r + q * .8) * f;
      v = vec4(mix(aco, destaque, q), clamp(.38 + p.z * .3 + q * .3, .1, .9) * forca);
    }`));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, "precision mediump float; varying vec4 v; void main() { gl_FragColor = v; }"));
  ["a", "b", "r"].forEach((n, i) => gl.bindAttribLocation(prog, i, n));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
  gl.useProgram(prog);
  for (const n of ["t", "giroA", "giroB", "escala", "tempo", "forca", "dpr", "onda", "res", "centro", "mouse", "clique", "aco", "destaque"]) uni[n] = gl.getUniformLocation(prog, n);
  bufR = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bufR);
  gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from({ length: N }, Math.random), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.enableVertexAttribArray(2);
  gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 0, 0);
  ordem.forEach((n, k) => preencher(k, n === "iniciais" ? desenharIniciais() : desenhos[n] || desenhos.esfera));
  gl.uniform3fv(uni.aco, [0.6, 0.69, 0.85]); gl.uniform3fv(uni.destaque, cor("--destaque"));
  gl.clearColor(...cor("--fundo"), 1);
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
  return true;
}
let ativo = !!gl && prepararGL();
if (!ativo) tela.hidden = true;
tela.addEventListener("webglcontextlost", () => { ativo = false; tela.hidden = true; });

// Posição na tela [x, y, tamanho] e giro de cada forma
function lugar(n) {
  const movel = L <= 760;
  if (n === "onda") return [L / 2, A * 0.27, Math.max(L * 0.23, 150)];
  if (n === "iniciais") { const r = $("#ancora").getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, Math.min(r.height * 0.62, L * 0.27)]; }
  return movel ? [L / 2, A * 0.52, L * 0.42] : [L * 0.75, A * 0.53, Math.min(L * 0.2, A * 0.38) * ({ esfera: 1.1, fluxo: 0.85 }[n] || 1)];
}
const girar = (n, s) => (n === "esfera" ? s * 0.12 : n === "onda" || n === "iniciais" ? Math.sin(s * 0.5) * 0.1 : -0.4 + Math.sin(s * 0.4) * 0.3);

let morf = 0, forca = 1, mx = -9999, my = -9999, clique = { x: 0, y: 0, t: -1e6 };
function desenhar(agora, dt) {
  if (!ativo) return;
  // Quanto cada capítulo já entrou na tela define a transformação
  let alvo = capitulos.reduce((s, el) => s + limitar((A * 0.75 - el.getBoundingClientRect().top) / (A * 0.5)), 0);
  let apagado = 0;
  for (const el of apagar) { const r = el.getBoundingClientRect(); apagado = Math.max(apagado, limitar((A * 0.7 - r.top) / (A * 0.35)) - limitar((A * 0.65 - r.bottom) / (A * 0.35))); }
  const parado = calmo.matches, k = parado ? 1 : 1 - Math.exp(-dt * 5);
  if (parado) alvo = Math.round(alvo);
  morf += (alvo - morf) * k;
  const i = Math.min(ordem.length - 2, Math.floor(morf)), t = morf - i;
  const p = lugar(ordem[i]), q = lugar(ordem[i + 1]), m = t * t * (3 - 2 * t), mix = (j) => p[j] + (q[j] - p[j]) * m;
  const base = L <= 760 ? 0.45 + 0.55 * limitar(morf - (ordem.length - 2)) : 1;
  forca += (base * (1 - apagado * 0.8) - forca) * k;
  const s = parado ? 0 : agora / 1000;

  gl.bindBuffer(gl.ARRAY_BUFFER, buffers[i]); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffers[i + 1]); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0);
  gl.uniform1f(uni.t, t); gl.uniform1f(uni.tempo, s % 1000);
  gl.uniform1f(uni.giroA, girar(ordem[i], s)); gl.uniform1f(uni.giroB, girar(ordem[i + 1], s));
  gl.uniform2f(uni.centro, mix(0), mix(1)); gl.uniform1f(uni.escala, mix(2)); gl.uniform1f(uni.forca, forca);
  gl.uniform2f(uni.mouse, mx, my); gl.uniform2f(uni.clique, clique.x, clique.y);
  gl.uniform1f(uni.onda, parado ? 99 : Math.min(99, (agora - clique.t) / 1000));
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.drawArrays(gl.POINTS, 0, N);
}

// ---------- Esfera de skills ----------
const orbita = $("#orbita"), grupos = $$("#grupos details");
const etiquetas = [...orbita.children].map((el, i, l) => {
  const y = 1 - (2 * (i + 0.5)) / l.length, r = Math.sqrt(1 - y * y), a = i * 2.39996;
  return { el, p: [Math.cos(a) * r, y, Math.sin(a) * r] };
});
let rx = 0.2, ry = 0, vx = 0, vy = 0, arrasto = null;
function acender() {
  const g = grupos.findIndex((d) => d.open);
  etiquetas.forEach((e) => e.el.classList.toggle("aceso", +e.el.dataset.g === g));
  girarEsfera(0);
}
function girarEsfera(dt) {
  if (!arrasto) { ry += vy + (calmo.matches ? 0 : dt * 0.18); rx += vx; vx *= 0.94; vy *= 0.94; rx += (0.2 - rx) * Math.min(1, dt); }
  const R = Math.min(orbita.clientWidth * 0.36, orbita.clientHeight * 0.44);
  const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
  for (const { el, p } of etiquetas) {
    const x = p[0] * cy + p[2] * sy, z1 = p[2] * cy - p[0] * sy, y = p[1] * cx - z1 * sx, z = p[1] * sx + z1 * cx;
    el.style.transform = `translate(-50%, -50%) translate(${(x * R).toFixed(1)}px, ${(y * R).toFixed(1)}px) scale(${(0.85 + z * 0.3).toFixed(3)})`;
    el.style.opacity = Math.max(el.classList.contains("aceso") ? 0.75 : 0.3, 0.6 + z * 0.4).toFixed(2);
    el.style.zIndex = Math.round(z * 10) + 10;
  }
}
grupos.forEach((d) => d.addEventListener("toggle", acender));
orbita.onpointerdown = (e) => { arrasto = [e.clientX, e.clientY]; orbita.setPointerCapture(e.pointerId); };
orbita.onpointermove = (e) => {
  if (!arrasto) return;
  vy = (e.clientX - arrasto[0]) * 0.007; vx = -(e.clientY - arrasto[1]) * 0.007;
  ry += vy; rx += vx; arrasto = [e.clientX, e.clientY];
  if (calmo.matches) { vx = vy = 0; girarEsfera(0); }
};
orbita.onpointerup = orbita.onpointercancel = () => (arrasto = null);

// ---------- Ponteiro: anel, botões magnéticos e pixels ----------
const abrir = $("#abrir");
let anel = null, ax = 0, ay = 0, at = 34, sobre = null;
if (temMouse && !calmo.matches) {
  anel = document.body.appendChild(Object.assign(document.createElement("div"), { id: "anel" }));
  addEventListener("pointermove", (e) => {
    if (mx < 0) { ax = e.clientX; ay = e.clientY; }
    mx = e.clientX; my = e.clientY; sobre = e.target.closest?.("a, button, summary, #orbita");
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { mx = my = -9999; });
  $$(".botao").forEach((b) => {
    b.style.transition = "translate .25s ease-out";
    b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.2}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`; });
    b.addEventListener("pointerleave", () => (b.style.translate = ""));
  });
}
const enxame = calmo.matches ? [] : Array.from({ length: 14 }, (_, i) => {
  const el = document.body.appendChild(document.createElement("i"));
  el.className = "pixel"; el.style.width = el.style.height = `${2 + (i % 3)}px`;
  return { el, a: Math.random() * 6.28, v: (0.5 + Math.random()) * (i % 4 ? 1 : -1), d: 7 + Math.random() * 12 };
});
function ponteiro(s, dt) {
  const r = abrir.getBoundingClientRect();
  for (const e of enxame) {
    const a = e.a + s * e.v, d = r.width / 2 + e.d + Math.sin(s * 2 + e.a * 5) * 3;
    e.el.style.transform = `translate(${r.left + r.width / 2 + Math.cos(a) * d}px, ${r.top + r.height / 2 + Math.sin(a) * d}px)`;
  }
  if (!anel) return;
  const k = 1 - Math.exp(-dt * 18), fora = mx < 0 || $("#terminal").open;
  if (!fora) { ax += (mx - ax) * k; ay += (my - ay) * k; }
  at += ((sobre ? 54 : 34) - at) * k;
  anel.style.opacity = fora ? 0 : 0.8;
  anel.style.transform = `translate(${ax - 17}px, ${ay - 17}px) scale(${at / 34})`;
}
document.addEventListener("click", (e) => {
  if (calmo.matches || !e.target.closest("a, button, summary")) return;
  const r = e.target.getBoundingClientRect(), x = e.detail ? e.clientX : r.left + r.width / 2, y = e.detail ? e.clientY : r.top + r.height / 2;
  clique = { x, y, t: performance.now() };
  for (let i = 0; i < 12; i++) {
    const p = document.body.appendChild(document.createElement("i")), a = Math.random() * 6.28, d = 25 + Math.random() * 55;
    p.className = "pixel"; p.style.width = p.style.height = `${3 + (i % 3)}px`;
    p.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: `translate(${x + Math.cos(a) * d}px, ${y + Math.sin(a) * d + 20}px) scale(0)` }], { duration: 450 + Math.random() * 300, easing: "ease-out" }).onfinish = () => p.remove();
  }
});

// ---------- Ciclo principal ----------
let antes = 0;
function quadro(agora) {
  const dt = Math.min((agora - antes) / 1000 || 0, 0.05); antes = agora;
  desenhar(agora, dt);
  const o = orbita.getBoundingClientRect();
  if (o.bottom > 0 && o.top < A) girarEsfera(dt);
  ponteiro(agora / 1000, dt);
  if (!calmo.matches) requestAnimationFrame(quadro);
}
function aoRolar() {
  const total = document.documentElement.scrollHeight - innerHeight;
  $("#progresso").style.transform = `scaleX(${total ? scrollY / total : 0})`;
  if (percurso) trilho.style.transform = `translateX(${-limitar((scrollY - exp.offsetTop) / percurso) * percurso}px)`;
  if (pilha) paineis.slice(0, -1).forEach((p, i) => {
    const v = limitar(paineis[i + 1].getBoundingClientRect().top / A);
    p.style.opacity = limitar(v * 1.6 - 0.6); p.style.transform = `scale(${0.94 + v * 0.06})`;
  });
  if (calmo.matches) requestAnimationFrame(quadro);
}
function ajustar() {
  medir();
  const d = Math.min(devicePixelRatio || 1, 1.5);
  if (ativo) {
    tela.width = L * d; tela.height = A * d; gl.viewport(0, 0, tela.width, tela.height);
    gl.uniform2f(uni.res, L, A); gl.uniform1f(uni.dpr, d);
  }
  aoRolar();
}
addEventListener("scroll", aoRolar, { passive: true });
addEventListener("resize", ajustar);
calmo.addEventListener("change", () => location.reload());
document.fonts.ready.then(() => { if (ativo) preencher(ordem.length - 1, desenharIniciais()); ajustar(); });
ajustar(); acender();
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
requestAnimationFrame(quadro);

// ---------- Terminal ----------
const term = $("#terminal"), saida = $("#saida"), campo = $("#comando");
abrir.ariaLabel = UI.abrir; $("#fechar").ariaLabel = UI.fechar; campo.placeholder = UI.dicaCampo;
const respostas = {
  ajuda: () => Object.values(UI.comandos).map(([n, d]) => n.padEnd(13) + d).join("\n"),
  sobre: () => `${SITE.nome}, ${SITE.cargo}\n${SITE.resumo}`,
  projetos: () => [...SITE.projetos, ...SITE.independentes].map((p) => `${p.nome}\n  ${p.resumo || p.texto}`).join("\n"),
  experiencia: () => SITE.experiencia.map((e) => `${e.periodo}: ${e.cargo}, ${e.empresa}`).join("\n"),
  skills: () => SITE.skills.map((s) => `${s.grupo}: ${s.itens.join(", ")}`).join("\n"),
  contato: () => [c.email, c.linkedin, c.github].filter(Boolean).join("\n"),
};
function escrever(texto, classe = "") {
  const el = document.createElement("div"); el.className = classe; el.textContent = texto;
  saida.append(el); saida.scrollTop = saida.scrollHeight;
}
abrir.onclick = () => { term.showModal(); if (!saida.childElementCount) escrever(UI.ola); campo.focus(); };
$("#fechar").onclick = () => term.close();
term.onclick = (e) => { if (e.target === term) term.close(); };
$("#linha").onsubmit = (e) => {
  e.preventDefault();
  const bruto = campo.value.trim(); campo.value = "";
  if (!bruto) return;
  const nome = bruto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/^\//, "");
  // Aceita os comandos nos dois idiomas
  const id = Object.keys(UI.comandos).find((k) => k === nome || Object.values(CONTEUDO).some((s) => s.ui.comandos[k][0] === nome));
  if (id === "limpar") return saida.replaceChildren();
  if (id === "sair") return term.close();
  escrever(`> ${bruto}`, "cmd");
  escrever(id ? respostas[id]() : UI.naoAchei);
};
