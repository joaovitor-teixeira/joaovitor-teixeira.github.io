/* Portfólio João Vitor Teixeira. JavaScript puro, sem bibliotecas.
   1 ferramentas  2 montagem  3 nome  4 pilha  5 rolagem  6 case  7 eventos */
(() => {
'use strict';
/* 1. ferramentas ------------------------------------------------------------ */
const D = window.PORTFOLIO, P = D.projetos;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const mov = matchMedia('(prefers-reduced-motion: reduce)'), calmo = () => mov.matches, cel = () => innerWidth <= 820;
const ale = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; };   /* acaso fixo: mesma folha, mesmo desvio */
const vis = (e) => e.getBoundingClientRect();
const img = (s, a = '', x = '') => `<img src="${esc(s)}" alt="${esc(a)}" ${x}>`;
const textoParte = (p) => p.autoria === 'integral' ? 'Autoria integral' : 'Trabalho em equipe';
const folhinhas = (p) => (p.paleta || []).length ? `<span class="fs" aria-hidden="true">${p.paleta.map((c) => `<u style="background:${esc(c)}"></u>`).join('')}</span>` : '';   /* paleta do cliente */
const parte = (p) => `<span class="parte">${folhinhas(p)}${textoParte(p)}</span>`;

/* logos de clientes, cada uma com link para o Instagram da marca */
const clientes = (p, curto) => `<div class="cli"><h4>${esc(p.clientes.titulo)}</h4><ul>${p.clientes.marcas.filter((m) => !curto || m.destaque).map((m) => { const i = img(m.src, m.nome, 'loading="lazy"'); return `<li>${m.instagram ? `<a href="https://www.instagram.com/${esc(m.instagram)}/" target="_blank" rel="noopener" title="@${esc(m.instagram)}">${i}</a>` : `<span>${i}</span>`}</li>`; }).join('')}</ul></div>`;

/* 2. montagem ------------------------------------------------------------------ */
$('#lista').innerHTML = P.map((p, i) => `<li><a href="#${p.slug}" data-i="${i}"><strong>${esc(p.nome)}</strong><span>${esc(p.categoria)}</span>${parte(p)}</a></li>`).join('');
$('#destaques').innerHTML = P.map((p, i) => `<section class="destaque ${p.lugar}" data-tom="${p.tom}"><h3 class="t"><span class="sobe"><span>${esc(p.nome)}</span></span></h3>
  ${p.inicio === 'capa' ? `<a class="colado peca" href="#${p.slug}" aria-label="Abrir ${esc(p.nome)}" data-src="${esc(p.capa.src)}" data-alt="${esc(p.capa.alt)}" style="--p:${p.proporcao}"></a>` : `<div class="peca" data-vivo="${i}"></div>`}
  <div class="info"><p class="res">${esc(p.resumo)}</p><p class="exp">${esc(p.explica)}</p><p class="ft"><b>${esc(p.categoria)}</b><br>${esc([p.cliente, p.ano].filter(Boolean).join(', '))}</p>${parte(p)}<div class="acoes"><a class="bt" href="#${p.slug}">Ver o projeto completo</a>${p.instagram.length ? `<a class="bt vz" href="https://www.instagram.com/${esc(p.instagram[0])}/" target="_blank" rel="noopener">@${esc(p.instagram[0])} no Instagram</a>` : ''}</div></div>${p.clientes ? clientes(p, true) : ''}</section>`).join('');
$$('[data-vivo]').forEach((e) => window.PECAS(e, P[+e.dataset.vivo], true));
$('#trajetoria').innerHTML = D.trajetoria.map((t) => `<div><b>${esc(t.onde)}</b><span>${esc(t.o)}</span>${t.quando ? `<span>${esc(t.quando)}</span>` : ''}</div>`).join('');
$('#metodo').innerHTML = D.metodo.map((m) => `<li><b>${esc(m.nome)}</b><span>${esc(m.texto)}</span></li>`).join('');
$('#servicos ul').innerHTML = D.servicos.map((s) => `<li><strong data-t="${esc(s.nome)}">${esc(s.nome)}</strong><span>${esc(s.texto)}</span></li>`).join('');
$('.canais').innerHTML = D.contato.map((c) => `<li>${c.link ? `<a href="${esc(c.link)}"><strong>${esc(c.nome)}</strong>${esc(c.valor)}</a>` : `<strong>${esc(c.nome)}</strong>a preencher`}</li>`).join('');
$('.manifesto').innerHTML = $('.manifesto').textContent.split(' ').map((w) => `<span>${esc(w)}</span>`).join(' ');

/* galeria que corre com a rolagem: peças reais, cada uma leva ao seu projeto */
$('.trilho').innerHTML = D.galeria.map((g) => { const p = P.find((q) => q.slug === g.projeto); return `<a href="#${p.slug}" tabindex="-1" style="--ar:${g.formato}">${img(g.src, '', 'draggable="false"')}<span>${esc(p.nome)}</span></a>`; }).join('');

/* imagem colada em folhas */
const olho = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('ok'); olho.unobserve(e.target); } }), { threshold: .06 });
function colar(raiz) {
  $$('.colado:not([data-feito])', raiz).forEach((el, n) => {
    el.dataset.feito = 1; const c = +(el.dataset.c || 4), l = +(el.dataset.l || 3); let h = '';
    for (let y = 0; y < l; y++) for (let x = 0; x < c; x++) {
      const k = y * c + x, s = n * 31 + k;
      h += `<s style="left:${100 / c * x}%;top:${100 / l * y}%;width:${100 / c + .12}%;height:${100 / l + .12}%;--k:${k % c + y};--ex:${(ale(s) * 40).toFixed()}px;--ey:${(-50 + ale(s + 5) * 20).toFixed()}px;--er:${(ale(s + 9) * 11).toFixed(1)}deg;--rr:${(ale(s + 3) * .22).toFixed(2)}deg;--hx:${(ale(s + 13) * 9).toFixed(1)}px;--hy:${(ale(s + 17) * 9).toFixed(1)}px;--hr:${(ale(s + 21) * 1.7).toFixed(2)}deg">${img(el.dataset.src, k ? '' : el.dataset.alt, `decoding="async" style="width:${c * 100}%;height:${l * 100}%;left:${-x * 100}%;top:${-y * 100}%"`)}</s>`;
    }
    el.innerHTML = h; if (calmo()) el.classList.add('ok'); else olho.observe(el);
  });
}
colar(document);

/* 3. nome --------------------------------------------------------------------- */
class Nome {
  constructor(el) {
    this.el = el; this.x = this.y = -1e4; this.monta();
    el.addEventListener('pointermove', (e) => { if (calmo()) return; const r = vis(el); this.x = e.clientX - r.left; this.y = e.clientY - r.top; this.anda(); });
    el.addEventListener('pointerleave', () => { this.x = -1e4; this.anda(); });
  }
  monta() {
    const v = this.el.dataset.versao, faixa = this.el.classList.contains('faixa'), L = (cel() ? this.el.dataset.linhasCel : this.el.dataset.linhas).split('|'), cx = v === '2' ? (t) => t : (t) => t.toUpperCase();
    let k = 0;
    const letras = (t) => [...cx(t)].map((c) => c === ' ' ? ' ' : `<i style="--k:${k++}">${esc(c)}</i>`).join('');
    const linha = (t) => v === '2' ? t.split(' ').map((w) => `<span class="${w === 'Vitor' ? 'v' : ''}">${letras(w)}</span>`).join('<span style="letter-spacing:-.06em"> </span>') : letras(t);
    this.el.innerHTML = L.map((t) => { const a = linha(t), dois = v !== '2' || faixa; return `<div class="li" style="font-size:100px">${dois ? `<span class="tras">${a}</span>` : ''}<span class="frente">${a}</span></div>`; }).join('');
    /* cada linha cresce até a largura da coluna */
    const marg = faixa ? parseFloat(getComputedStyle($('.topo')).paddingLeft) : 0, W = this.el.clientWidth - marg * 2 - W0(this.el) * (v === '2' ? .03 : .012), teto = L.length > 1 && !cel() ? innerHeight * .46 : 1e9;
    let y = faixa ? marg * .75 : 0;
    $$('.li', this.el).forEach((li, n) => {
      const f = Math.min(W / li.offsetWidth * 100, teto), acento = /[ãÃôÔ]/.test(L[n]), alto = v === '2' ? .80 : acento ? .93 : .72, baixo = .93;
      li.style.fontSize = f.toFixed(2) + 'px'; li.style.left = marg + 'px';
      li.style.top = (y + f * (alto - baixo)).toFixed(1) + 'px'; li._f = f; y += f * (alto + .055);
    });
    this.el.style.setProperty('--nh', (y + (faixa ? marg * -.3 : 0)).toFixed(1) + 'px');
    this.ls = $$('.li', this.el).flatMap((li) => { const fr = $$('.frente i', li), tr = $$('.tras i', li); return fr.map((e, n) => ({ e, t: tr[n], f: li._f, a: 0, v: 0 })); });
    const r = vis(this.el); this.ls.forEach((l) => { const q = vis(l.e); l.cx = q.left - r.left + q.width / 2; l.cy = q.top - r.top + q.height / 2; }); this.pinta();
  }
  anda() { if (!this.raf) this.raf = requestAnimationFrame(() => this.passo()); }
  passo() {
    this.raf = 0; let vivo = false;
    for (const l of this.ls) { const alvo = lim(1 - Math.hypot(l.cx - this.x, (l.cy - this.y) * .5) / (l.f * .72)); l.v = (l.v + (alvo - l.a) * .16) * .7; l.a += l.v; if (Math.abs(l.v) + Math.abs(alvo - l.a) > .002) vivo = true; else l.a = alvo; }
    this.pinta(); if (vivo) this.anda();
  }
  /* em repouso o azul fica logo atrás; perto do mouse a letra sobe e o azul aparece mais */
  pinta() { for (const l of this.ls) { const f = l.f, s = l.a * f; if (l.a || l.e.style.transform) l.e.style.transform = `translate(${(-s * .012).toFixed(2)}px,${(-s * .045).toFixed(2)}px)`; if (l.t) l.t.style.transform = `translate(${(f * .02 + s * .012).toFixed(2)}px,${(f * .017 + s * .012).toFixed(2)}px)`; } }
}
const W0 = (e) => e.clientWidth;
let paineis = [];
function armar() {
  paineis = $$('.nome').map((el) => new Nome(el));
}

/* 4. retrato: a sombra azul se move com o mouse, como no nome ------------------------------------ */
const ini = $('#inicio'), ef = $('.eu-foto'), rt = { x: 0, y: 0, a: 0, b: 0, r: 0 };
const poeFoto = () => { ef.style.setProperty('--sx', (22 - rt.x * 34).toFixed(1) + 'px'); ef.style.setProperty('--sy', (6 - rt.y * 14).toFixed(1) + 'px'); ef.style.setProperty('--fx', (rt.x * 10).toFixed(1) + 'px'); };
const andaFoto = () => { rt.r = 0; rt.x += (rt.a - rt.x) * .12; rt.y += (rt.b - rt.y) * .12; poeFoto(); if (Math.abs(rt.a - rt.x) + Math.abs(rt.b - rt.y) > .003) rt.r = requestAnimationFrame(andaFoto); };
ini.addEventListener('pointermove', (e) => { if (calmo() || e.pointerType !== 'mouse') return; rt.a = e.clientX / innerWidth * 2 - 1; rt.b = e.clientY / innerHeight * 2 - 1; if (!rt.r) rt.r = requestAnimationFrame(andaFoto); });
poeFoto();
/* lentes escuras: ao passar o mouse, tocar ou teclar Enter */
ef.addEventListener('click', () => ef.classList.toggle('on')); ef.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ef.classList.toggle('on'); } });

/* 5. rolagem em cenas ---------------------------------------------------------------------------
   Cada seção prende no fim e a próxima passa por cima, como um corte de filme.
   A galeria e a frase ficam presas enquanto a rolagem conduz o movimento. */
const casa = $('#casa'), caso = $('#case'), topo = $('.topo'), muro = $('.muro'), tr = $('.trilho'), frase = $('#frase'), pal = $$('span', $('.manifesto'));
const cenas = $$(':scope > section, #destaques > section', casa).map((e) => ({ e, y: 0, h: 0, p: $('.peca', e), t: $('.sobe', e) }));
let viagem = 0;
function medir() {
  if (casa.hidden) return; const H = innerHeight;
  viagem = Math.max(0, tr.scrollWidth - innerWidth); muro.style.height = calmo() ? '' : H + Math.min(viagem * .6, H * 2.4) + 'px';
  let y = 0; for (const c of cenas) { c.h = c.e.offsetHeight; c.y = y; y += c.h; c.e.style.top = Math.min(0, H - c.h) + 'px'; }
}
/* posição real de um elemento na página, mesmo com a seção presa */
const real = (el) => { const c = cenas.find((q) => q.e.contains(el)); return c ? c.y + (el === c.e ? 0 : vis(el).top - vis(c.e).top) : scrollY + vis(el).top; };
let ped = 0, antes = 0; const pedir = () => { if (!ped) ped = requestAnimationFrame(quadro); };
function quadro() {
  ped = 0; const H = innerHeight, Y = scrollY;
  if (!caso.hidden) { document.body.dataset.tom = caso.dataset.tom; return; }
  let s = cenas[0];
  cenas.forEach((c, i) => {
    const x = cenas[i + 1], topoC = c.y - Y; if (topoC <= H * .55) s = c;
    if (calmo()) return;
    const k = x ? lim((H - (x.y - Y)) / H) : 0;                     /* quanto a próxima cena já cobriu esta */
    if (k !== c.k) { c.k = k; c.e.style.setProperty('--c', k.toFixed(3)); c.e.classList.toggle('fora', k === 1); }
    if (c.p && !c.p.classList.contains('colado')) { const a = lim((H - topoC - H * .12) / (H * .62)), b = 1 - (1 - a) * (1 - a); if (b !== c.a) { c.a = b; c.p.style.clipPath = b >= 1 ? '' : `inset(${((1 - b) * 20).toFixed(2)}% ${((1 - b) * 24).toFixed(2)}%)`; } }
    if (c.t && topoC < H * .78) c.t.classList.add('ok');
  });
  const m = cenas.find((c) => c.e === muro), km = lim((Y - m.y + H * .25) / (m.h - H * .75)); tr.style.transform = `translateX(${(-viagem * km).toFixed(1)}px)`;
  const f = cenas.find((c) => c.e === frase), kf = lim((Y - f.y + H * .3) / Math.max(1, f.h - H * .85)); pal.forEach((w, i) => w.classList.toggle('lida', i / pal.length < kf));
  document.body.dataset.tom = s.e.dataset.tom;
  const id = s.e.closest('#destaques') ? 'projetos' : s.e.id === 'frase' ? 'sobre' : s.e.id; $$('.topo nav a').forEach((a) => a.classList.toggle('aqui', a.hash === '#' + id));
}
addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - antes) > 3) topo.classList.toggle('some', y > antes && y > 140); antes = y; espia.classList.remove('on'); pedir(); }, { passive: true });
topo.addEventListener('focusin', () => topo.classList.remove('some'));
/* teclado: se o foco cair em uma cena coberta, a página volta até ela */
casa.addEventListener('focusin', (e) => { const t = e.target, c = cenas.find((q) => q.e.contains(t)); if (!c || !t.matches(':focus-visible')) return; requestAnimationFrame(() => { const i = cenas.indexOf(c), x = cenas[i + 1], y = real(t), H = innerHeight, fim = y + t.offsetHeight; if (y < scrollY + 70 || fim > scrollY + H - 20 || (x && x.y - scrollY < fim - scrollY + 10)) scrollTo(0, Math.max(0, Math.min(y - H * .35, c.y + Math.max(0, c.h - H)))); }); });
new ResizeObserver(() => { medir(); pedir(); }).observe(tr); cenas.forEach((c) => { if (c.e !== muro) new ResizeObserver(() => { medir(); pedir(); }).observe(c.e); });

/* abertura: tela azul, o nome entra e a tela recolhe até virar a faixa */
async function abertura() {
  let vista = false; try { vista = sessionStorage.getItem('abertura') === '1'; sessionStorage.setItem('abertura', '1'); } catch {}
  if (vista || calmo() || location.hash || scrollY > 10) return;
  const nome = $('.nome.faixa'), r = vis(nome), H = innerHeight, d = document.createElement('div'); d.id = 'tela'; document.body.append(d); document.body.classList.add('abrindo');
  const op = { duration: 900, easing: 'cubic-bezier(.76,0,.18,1)', fill: 'both' }, desce = H / 2 - (r.top + r.height / 2);
  const A = []; let fim = false; const pula = () => { if (fim) return; fim = true; A.forEach((a) => a.finish()); }; ['pointerdown', 'wheel', 'keydown', 'touchmove'].forEach((n) => addEventListener(n, pula, { once: true, passive: true }));
  nome.style.transform = `translateY(${desce}px)`;
  $$('.nome.faixa .frente i').forEach((l, i) => A.push(l.animate([{ transform: 'translateY(105%) rotate(6deg)', opacity: 0 }, { opacity: 1, offset: .3 }, { transform: 'none', opacity: 1 }], { duration: 760, delay: 120 + i * 62, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' })));
  $$('.nome.faixa .tras i').forEach((l, i) => A.push(l.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, delay: 700 + i * 40, fill: 'backwards' })));
  for (let t = 0; t < 1500 && !fim; t += 50) await espera(50);
  nome.style.transform = ''; document.body.classList.add('recolhe');
  A.push(nome.animate([{ transform: `translateY(${desce}px)` }, { transform: 'none' }], op), d.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: `inset(${r.top}px 0 ${Math.max(0, H - r.bottom)}px 0)` }], op));
  const sobe = (e, y, at) => e && A.push(e.animate([{ transform: `translateY(${y})`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 950, delay: fim ? 0 : at, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
  sobe($('.eu-foto'), '46%', 260); [...$('.eu').children].forEach((e, i) => sobe(e, '40px', 520 + i * 110)); sobe(topo, '-100%', 560);
  if (fim) A.forEach((a) => a.finish());
  await A.find((a) => a.effect.target === d).finished.catch(() => {}); d.remove(); document.body.classList.remove('abrindo', 'recolhe');
}

/* 6. case: a troca de página cola folhas na tela e depois as solta --------------------------- */
const cort = $('#cortina'); let ocupado = false, volta = 0;
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
async function virar(troca) {
  if (ocupado) return; ocupado = true;
  if (calmo()) { troca(); ocupado = false; return; }
  const c = cel() ? 3 : 6, l = cel() ? 5 : 4; let h = ''; for (let i = 0; i < c * l; i++) h += `<u class="${(i * 7) % 5 === 1 ? 'z' : ''}" style="left:${i % c * 100 / c}%;top:${Math.floor(i / c) * 100 / l}%;width:${100 / c + .3}%;height:${100 / l + .3}%"></u>`;
  cort.innerHTML = h; cort.classList.add('on'); const us = [...cort.children], at = (i) => (i % c + Math.floor(i / c)) * 26;
  us.forEach((u, i) => u.animate([{ opacity: 0, transform: `translate(${ale(i) * 60}px,-70px) rotate(${ale(i + 3) * 16}deg) scale(1.2)` }, { opacity: 1, offset: .35 }, { opacity: 1, transform: `rotate(${ale(i + 9) * .5}deg)` }], { duration: 300, delay: at(i), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' }));
  await espera(at(us.length - 1) + 310); troca(); const im = $('img', caso); if (im && !caso.hidden) try { await Promise.race([im.decode(), espera(500)]); } catch {}
  us.forEach((u, i) => { u.style.transformOrigin = '50% 0'; u.animate([{ transform: 'perspective(900px) rotateX(0)' }, { transform: 'perspective(900px) rotateX(96deg)' }], { duration: 340, delay: at(i), easing: 'cubic-bezier(.6,0,.8,.4)', fill: 'both' }); });
  await espera(at(us.length - 1) + 350); cort.classList.remove('on'); cort.innerHTML = ''; ocupado = false; if (location.hash.slice(1) !== (caso.hidden ? '' : caso.dataset.slug)) rota();
}
const peso = { grande: 'g', medio: 'm', pequeno: 'p' };
function monta(p) {
  const x = P[(P.indexOf(p) + 1) % P.length], T = p.textos, G = p.galeria;
  const bloco = (b) => `<section class="c-b"><h2>${esc(b.titulo)}</h2><p>${esc(b.texto)}</p></section>`;
  const fig = (g) => `<figure class="${peso[g.tam]}"${g.max ? ` style="max-width:${g.max}"` : ''}>${g.fundo ? `<div class="c-m" style="background:${g.fundo}">${img(g.src, g.alt, 'loading="lazy"')}</div>` : img(g.src, g.alt, 'loading="lazy"')}<figcaption>${esc(g.legenda)}</figcaption></figure>`;
  caso.dataset.slug = p.slug; caso.dataset.tom = p.tom;
  const vivo = '<div class="c-vivo"></div>', topoVivo = p.topo === 'vivo';
  caso.innerHTML = `${topoVivo ? `<div class="capa-v ${p.vivo.tipo}">${vivo}</div>` : `<div class="capa ${p.capa.inteira ? 'inteira' : ''}">${img(p.capa.src, p.capa.alt)}</div>`}<h1 class="t c-t ${topoVivo ? 'solto' : ''}" tabindex="-1">${esc(p.nome)}</h1>
  <p class="c-r">${esc(p.resumo)}</p>
  <div class="c-f"><dl>${[['Cliente', p.cliente], ['Ano', p.ano], ['Categoria', p.categoria], ['Créditos', p.creditos]].filter((l) => l[1]).map(([a, v]) => `<div><dt>${a}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  <div class="c-p"><strong>${textoParte(p)}</strong><p>${esc(p.papel)}</p>${folhinhas(p)}</div></div>
  ${topoVivo ? '' : `<div class="c-meio">${vivo}</div>`}<div class="c-textos">${T.map(bloco).join('')}</div>${p.clientes ? clientes(p) : ''}${G.length ? `<div class="c-g">${G.map(fig).join('')}</div>` : ''}
  ${p.instagram.length ? `<section class="c-ig"><h2>${esc(p.nome)} no Instagram</h2>${p.instagram.map((u) => `<a href="https://www.instagram.com/${esc(u)}/" target="_blank" rel="noopener"><strong>@${esc(u)}</strong><span>Abrir perfil</span></a>`).join('')}</section>` : ''}
  <a class="prox" href="#${x.slug}"><p>Próximo projeto</p><strong class="t">${esc(x.nome)}</strong>${img(x.vitrine, '', 'loading="lazy"')}</a><a class="fecha" href="#projetos" data-fecha>Fechar</a>`;
  window.PECAS($('.c-vivo', caso), p);
}
/* salto longo no menu: corte rápido em azul em vez de rolar a página inteira */
async function corte(el) { const d = document.createElement('div'); d.id = 'tela'; document.body.append(d); const o = { duration: 340, easing: 'cubic-bezier(.76,0,.18,1)', fill: 'both' }; await d.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], o).finished; scrollTo(0, real(el)); await espera(180); medir(); scrollTo(0, real(el)); await d.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], o).finished; d.remove(); }
const abrir = (p) => virar(() => { if (!casa.hidden) volta = scrollY; monta(p); casa.hidden = true; caso.hidden = false; scrollTo(0, 0); topo.classList.remove('some'); document.title = p.nome + ', João Vitor Teixeira'; $('h1', caso).focus({ preventScroll: true }); quadro(); });
const fechar = (el) => virar(() => { caso.hidden = true; caso.innerHTML = ''; casa.hidden = false; document.title = 'João Vitor Teixeira, designer'; medir(); scrollTo(0, el ? real(el) : volta); quadro(); });
function rota() {
  if (ocupado) return; const h = location.hash.slice(1), p = P.find((q) => q.slug === h);
  if (p) { if (caso.hidden || caso.dataset.slug !== p.slug) abrir(p); } else if (!caso.hidden) fechar(h && h !== 'projetos' ? document.getElementById(h) : null);
}

/* 7. eventos ------------------------------------------------------------------------------- */
const espia = $('#espia'), menu = $('#menu'), bt = $('.abre');
const menuVai = (a) => { menu.hidden = !a; bt.textContent = a ? 'Fechar' : 'Menu'; bt.setAttribute('aria-expanded', a); document.body.classList.toggle('menu-aberto', a); document.body.style.overflow = a ? 'hidden' : ''; };
bt.onclick = () => menuVai(menu.hidden);
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey) return; if (!menu.hidden) menuVai(false);
  const h = a.getAttribute('href').slice(1); espia.classList.remove('on');
  if (P.some((q) => q.slug === h)) { if (location.hash === '#' + h) { e.preventDefault(); rota(); } return; }
  const el = document.getElementById(h); if (!el) return; e.preventDefault(); history.replaceState(null, '', '#' + h);
  if (!caso.hidden) return fechar('fecha' in a.dataset ? null : el);
  const y = real(el); if (calmo()) return scrollTo(0, y); if (Math.abs(y - scrollY) > innerHeight * 3) return corte(el); scrollTo({ top: y, behavior: 'smooth' });
});
addEventListener('keydown', (e) => { if (e.key !== 'Escape' || $('dialog[open]')) return; if (!menu.hidden) { menuVai(false); bt.focus(); } else if (!caso.hidden) $('[data-fecha]').click(); });
addEventListener('hashchange', rota);
if (matchMedia('(hover:hover)').matches) $$('#lista a').forEach((a, i) => {
  a.addEventListener('pointerenter', () => { const im = $('img', espia); im.src = P[i].vitrine; espia.style.setProperty('--g', (i % 2 ? 4 : -4) + 'deg'); espia.classList.add('on'); });
  a.addEventListener('pointermove', (e) => { const w = espia.offsetWidth, h = espia.offsetHeight; espia.classList.add('on'); espia.style.transform = `translate(${lim(e.clientX + 30, 0, innerWidth - w - 20)}px,${lim(e.clientY - h / 2, 76, Math.max(76, innerHeight - h - 16))}px)`; });
  a.addEventListener('pointerleave', () => espia.classList.remove('on'));
});
let larguraAntes = innerWidth;
addEventListener('resize', () => { if (innerWidth === larguraAntes) return pedir(); larguraAntes = innerWidth; paineis.forEach((p) => p.monta()); medir(); pedir(); });
Promise.all([document.fonts.load('800 100px "Brico"'), document.fonts.load('italic 400 100px "News"')]).catch(() => {}).then(() => { armar(); medir(); abertura(); pedir(); if (location.hash) { const e = document.getElementById(location.hash.slice(1)); if (P.some((p) => '#' + p.slug === location.hash)) rota(); else if (e) scrollTo(0, real(e)); } });
})();
