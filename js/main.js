/* =========================================================
   FISIOTERAPIA SANTA RITA — interações
   ========================================================= */
(() => {
'use strict';
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const isMobile = () => window.matchMedia('(max-width:768px)').matches;
const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
document.documentElement.classList.remove('no-js');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- DADOS ---------------- */
const UNITS = [
  { name:'Asa Norte', addr:'STN, Bloco D, Edifício Life Center, sala 10 · Asa Norte, Brasília/DF', ref:'Ed. Life Center',
    tel:'(61) 3273-3366', telHref:'+556132733366', wa:'5561991053618', waTxt:'(61) 99105-3618',
    maps:'https://www.google.com/maps/search/?api=1&query=Fisioterapia+Santa+Rita+Edificio+Life+Center+Asa+Norte+Brasilia' },
  { name:'Taguatinga Sul', addr:'QSE Área Especial nº 1 e 17 · dentro do Hospital Santa Marta, Taguatinga Sul/DF', ref:'Hospital Santa Marta',
    tel:'(61) 3356-0444', telHref:'+556133560444', wa:'5561991045464', waTxt:'(61) 99104-5464',
    maps:'https://www.google.com/maps/search/?api=1&query=Hospital+Santa+Marta+Taguatinga+Sul' },
  { name:'Samambaia', addr:'QS 406, Conjunto E, Lote 06, 2º andar · Edifício Arena Mall, Samambaia Norte/DF', ref:'Ed. Arena Mall',
    tel:'(61) 3357-2742', telHref:'+556133572742', wa:'5561993549784', waTxt:'(61) 99354-9784',
    maps:'https://www.google.com/maps/search/?api=1&query=Arena+Mall+Samambaia+QS+406' }
];

const SPECS = [
  { id:'ortopedica', short:'Ortopédica', name:'Fisioterapia Ortopédica', img:'ortopedica',
    desc:'Recuperação de lesões musculares, articulares e ósseas, com exercícios terapêuticos, terapia manual e recursos modernos para devolver força e mobilidade.',
    tags:['Entorses e fraturas','Tendinites','Dor no joelho e ombro','Pós-trauma'] },
  { id:'rpg', short:'R.P.G.', name:'R.P.G. — Reeducação Postural Global', img:'rpg',
    desc:'Método que trata o corpo como uma cadeia única: alonga, realinha e corrige a postura para aliviar dores crônicas pela causa, e não apenas pelo sintoma.',
    tags:['Escoliose','Hérnia de disco','Dor lombar e cervical'] },
  { id:'pilates', short:'Pilates', name:'Pilates', img:'pilates',
    desc:'Fortalece o corpo de maneira equilibrada, melhora a flexibilidade e promove uma postura correta, em aulas conduzidas por profissionais qualificados.',
    tags:['Postura','Flexibilidade','Pós-parto','Lesões esportivas'] },
  { id:'uro', short:'Uroginecológica', name:'Fisioterapia Uroginecológica', img:'uro',
    desc:'Cuidado especializado do assoalho pélvico, com acolhimento e privacidade, para mulheres em todas as fases: gestação, pós-parto e menopausa.',
    tags:['Incontinência urinária','Gestação','Pós-parto','Dor pélvica'] },
  { id:'neuro', short:'Neurológica', name:'Fisioterapia Neurológica', img:'neuro',
    desc:'Reabilitação de funções motoras e de equilíbrio após lesões do sistema nervoso, com foco na autonomia para as atividades do dia a dia.',
    tags:['AVC','Parkinson','Equilíbrio e quedas'] },
  { id:'resp', short:'Respiratória', name:'Fisioterapia Respiratória', img:'respiratoria',
    desc:'Técnicas para melhorar a capacidade pulmonar, a eliminação de secreções e o condicionamento, do bebê ao idoso.',
    tags:['Asma e bronquite','DPOC','Reabilitação pulmonar'] },
  { id:'cardio', short:'Cardiológica', name:'Fisioterapia Cardiológica', img:'cardio',
    desc:'Reabilitação cardiovascular supervisionada para recuperar o condicionamento com segurança após eventos e cirurgias cardíacas.',
    tags:['Pós-infarto','Pós-cirurgia cardíaca','Hipertensão'] },
  { id:'reumato', short:'Reumatológica', name:'Fisioterapia Reumatológica', img:'reumato',
    desc:'Controle da dor, proteção articular e manutenção da mobilidade para quem convive com doenças reumáticas.',
    tags:['Artrose','Artrite','Fibromialgia'] },
  { id:'atm', short:'ATM', name:'Disfunção da ATM', img:'atm',
    desc:'Tratamento da articulação da mandíbula e da musculatura da face e do pescoço, aliviando dores, estalos e tensões.',
    tags:['Dor na mandíbula','Bruxismo','Dor de cabeça tensional'] },
  { id:'drenagem', short:'Drenagem', name:'Drenagem Linfática', img:'drenagem',
    desc:'Técnica manual suave que estimula o sistema linfático, reduz inchaços e acelera a recuperação no pós-operatório.',
    tags:['Edemas','Pós-operatório','Retenção de líquidos'] },
  { id:'onco', short:'Oncológica', name:'Pós-operatório Oncológico', img:'oncologico',
    desc:'Acompanhamento sensível e técnico após cirurgias oncológicas, prevenindo e tratando linfedema e devolvendo amplitude de movimento.',
    tags:['Pós-mastectomia','Linfedema','Qualidade de vida'] },
  { id:'hosp', short:'Hospitalar', name:'Fisioterapia Hospitalar', img:'hospitalar',
    desc:'Desde 1998 dentro do Hospital Santa Marta: atendimento ao paciente internado para preservar a função e acelerar a alta.',
    tags:['Pacientes internados','Mobilização precoce','UTI e enfermaria'] },
  { id:'amb', short:'Ambulatorial', name:'Fisioterapia Ambulatorial', img:'ambulatorial',
    desc:'Consultórios confortáveis, ginásios completos e hidroterapia com turbilhão, com hora marcada e pontualidade.',
    tags:['Ginásio completo','Turbilhão','Hora marcada'] }
];

const FACETS = [
  ['Atendimento acompanhado de perto','Cada etapa do seu tratamento é registrada, revisada e medida, para que a evolução seja contínua e segura.'],
  ['Seus dados protegidos','Protocolos internacionais de segurança da informação garantem sigilo e integridade do seu prontuário.'],
  ['Higiene em padrão hospitalar','Práticas rigorosas na manipulação de materiais e na higienização de cada equipamento, entre um paciente e outro.'],
  ['Equipamentos sempre prontos','Programa de manutenção preventiva: aparelhos calibrados e revisados antes de qualquer falha.'],
  ['Equipe em evolução constante','Capacitação contínua dos fisioterapeutas, avaliada periodicamente pela Accreditation Canada.'],
  ['Parceiros monitorados','Prestadores de serviço também são avaliados, para que todo o entorno do seu cuidado tenha o mesmo padrão.']
];

const PLANS = [
  ['AFEB BRASAL',1],['AFFEGO',1],['AMIL',1],['ASETE',0],['ASFUB',1],['ASCADE',0],['ASSEFAZ',0],['BACEN',1],
  ['BRASIL ASSISTENCE',0],['BOMBEIROS',0],['CAEME',0],['CASSI',1],['CAESAN',1],['CASEC (CODEVASF)',1],['CARE PLUS',1],
  ['CLUB SAÚDE',0],['CONAB',1],['CNTI',0],['CENTRAL NACIONAL UNIMED',0,'Atendido apenas na unidade Asa Norte'],
  ['ELETRONORTE (E-VIDA)',0],['EMBRAPA (CASEMBRAPA)',1],['EMBRATEL PAME',1],['E-SAÚDE',0],['FAPES (BNDES)',1],['FASCAL',1],
  ['FUSEX',1],['GRAVIA',0],['GEAP',1],['INFRAERO',1],['LIFE EMPRESARIAL SAÚDE',1],['MED SERVICE',1],['NOTRE DAME',0],
  ['OMINT',1],['PAME',1],['PETROBRAS',1],['PLAN-ASSISTE',1],['PROASA',0],['POSTAL SAÚDE',0],['QUALITY',0],
  ['SAÚDE CAIXA',1],['SERPRO',1],['STF-MED',1],['STJ',0],['STM (PLAS/JMU)',1],['TJDFT',0],['TRE',0],['TST SAÚDE',1],
  ['TRF',1],['TRT',1],['UNAFISCO (SINDIFISCO)',1],['UNIMED SEGUROS',1],['UNIVIDA',0]
].map(([n, rpg, note]) => ({ n, rpg: !!rpg, note: note || '' }));

const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

/* ---------------- LOADER ---------------- */
const loader = $('#loader');
const yearEl = $('#loaderYear');
let y = 1996;
const yearTimer = setInterval(() => { y += 2; if (y >= 2026) { y = 2026; clearInterval(yearTimer); } yearEl.textContent = y; }, 45);
const finishLoad = () => {
  setTimeout(() => {
    loader.classList.add('is-done');
    document.body.classList.add('is-ready');
    runCounters();
    setTimeout(() => loader.remove(), 1200);
  }, reduce ? 0 : 900);
};
if (document.readyState === 'complete') finishLoad(); else window.addEventListener('load', finishLoad);
setTimeout(() => { if (!document.body.classList.contains('is-ready')) finishLoad(); }, 4000);

/* ---------------- SMOOTH SCROLL ---------------- */
let lenis = null;
if (typeof window.Lenis !== 'undefined' && !reduce) {
  lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
  if (hasGsap) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
}
const scrollToEl = el => { if (lenis) lenis.scrollTo(el, { offset: -70 }); else el.scrollIntoView({ behavior: 'smooth' }); };

/* ---------------- HEADER / NAV ---------------- */
const header = $('#header');
const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
const burger = $('#burger'), nav = $('#nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open);
  document.body.classList.toggle('is-locked', open);
  if (lenis) open ? lenis.stop() : lenis.start();
});
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); if (id.length < 2) return;
  const t = $(id); if (!t) return;
  e.preventDefault();
  if (nav.classList.contains('is-open')) burger.click();
  scrollToEl(t);
}));

/* ---------------- CURSOR ---------------- */
const cursor = $('#cursor');
if (window.matchMedia('(hover:hover)').matches) {
  let cx = 0, cy = 0, tx = 0, ty = 0;
  window.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; cursor.classList.add('is-on'); });
  const loop = () => { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cursor.style.left = cx + 'px'; cursor.style.top = cy + 'px'; requestAnimationFrame(loop); };
  loop();
  document.addEventListener('mouseover', e => cursor.classList.toggle('is-hover', !!e.target.closest('a,button,.facet,.pin,.dial__dot,.dial__label,input')));
}

/* ---------------- REVEAL ---------------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .15 });
$$('.reveal').forEach(el => io.observe(el));
// revela automaticamente os itens do hero após o loader
const heroReveal = () => $$('.hero .reveal').forEach((el, i) => setTimeout(() => el.classList.add('is-in'), 300 + i * 140));
document.addEventListener('transitionend', function once(e) { if (e.target === loader) { heroReveal(); document.removeEventListener('transitionend', once); } });
setTimeout(heroReveal, 2200);

/* ---------------- COUNTERS ---------------- */
let countersDone = false;
function runCounters() {
  if (countersDone) return; countersDone = true;
  $$('[data-count]').forEach(el => {
    const end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now(), dur = 1800;
    const step = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(end * e) + suf; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

/* ---------------- DIAMANTE 3D (canvas) ---------------- */
(function diamond() {
  const cv = $('#diamondCanvas'); if (!cv) return;
  const ctx = cv.getContext('2d');
  const V = [], E = [];
  const T = 8, G = 16;
  for (let i = 0; i < T; i++) { const a = i / T * Math.PI * 2 + Math.PI / T; V.push([Math.cos(a) * .52, -.46, Math.sin(a) * .52]); }
  for (let i = 0; i < G; i++) { const a = i / G * Math.PI * 2; V.push([Math.cos(a), -.08, Math.sin(a)]); }
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; V.push([Math.cos(a) * .42, .5, Math.sin(a) * .42]); }
  V.push([0, 1.02, 0]);
  const APEX = V.length - 1, MID = T + G;
  for (let i = 0; i < T; i++) E.push([i, (i + 1) % T, 'rose']);
  for (let i = 0; i < G; i++) E.push([T + i, T + (i + 1) % G, 'w']);
  for (let i = 0; i < T; i++) { const g = T + i * 2; E.push([i, g, 'w'], [i, T + (i * 2 + 1) % G, 'w'], [i, T + (i * 2 + 2) % G, 'w']); }
  for (let i = 0; i < 8; i++) { E.push([T + i * 2, MID + i, 'w'], [T + (i * 2 + 1) % G, MID + i, 'w'], [T + (i * 2 + 2) % G, MID + i, 'w'], [MID + i, APEX, 'rose']); }

  let W = 0, H = 0, dpr = 1, ry = 0, mx = 0, my = 0, smx = 0, smy = 0, running = true, sparks = [];
  const resize = () => { dpr = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  resize(); window.addEventListener('resize', resize);
  window.addEventListener('mousemove', e => { mx = e.clientX / window.innerWidth - .5; my = e.clientY / window.innerHeight - .5; });
  new IntersectionObserver(es => { running = es[0].isIntersecting; if (running) requestAnimationFrame(draw); }).observe(cv);

  function project(v, rx, ryy) {
    let [x, y, z] = v;
    let c = Math.cos(ryy), s = Math.sin(ryy);
    [x, z] = [x * c - z * s, x * s + z * c];
    c = Math.cos(rx); s = Math.sin(rx);
    [y, z] = [y * c - z * s, y * s + z * c];
    const p = 3.6 / (3.6 + z), sc = Math.min(W, H) * .36;
    return [W / 2 + x * sc * p, H / 2 + (y - .2) * sc * p, z];
  }
  function draw() {
    if (!running) return;
    ry += reduce ? 0 : .0045;
    smx += (mx - smx) * .05; smy += (my - smy) * .05;
    const rx = .32 + smy * .5, ryy = ry + smx * 1.2;
    ctx.clearRect(0, 0, W, H);
    const P = V.map(v => project(v, rx, ryy));
    E.forEach(([a, b, k]) => {
      const z = (P[a][2] + P[b][2]) / 2, alpha = .18 + (1 - (z + 1) / 2) * .7;
      ctx.strokeStyle = k === 'rose' ? `rgba(232,90,134,${alpha})` : `rgba(255,255,255,${alpha * .85})`;
      ctx.lineWidth = k === 'rose' ? 1.4 : 1;
      ctx.beginPath(); ctx.moveTo(P[a][0], P[a][1]); ctx.lineTo(P[b][0], P[b][1]); ctx.stroke();
    });
    if (Math.random() < .05) sparks.push({ i: Math.floor(Math.random() * V.length), life: 1 });
    sparks = sparks.filter(s => (s.life -= .025) > 0);
    sparks.forEach(s => {
      const [x, yy] = P[s.i], r = 9 * s.life;
      ctx.fillStyle = `rgba(255,255,255,${s.life})`;
      ctx.beginPath(); ctx.moveTo(x, yy - r); ctx.lineTo(x + r * .25, yy); ctx.lineTo(x, yy + r); ctx.lineTo(x - r * .25, yy); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x - r, yy); ctx.lineTo(x, yy + r * .25); ctx.lineTo(x + r, yy); ctx.lineTo(x, yy - r * .25); ctx.closePath(); ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();

/* ---------------- MANIFESTO: ROSA QUE DESABROCHA ---------------- */
(function rose() {
  const sec = $('#manifesto'), g = $('#rosePetals'); if (!g) return;
  const ns = 'http://www.w3.org/2000/svg', N = 34, petals = [];
  for (let k = 0; k < N; k++) {
    const t = k / (N - 1), L = 30 + t * 150, w = L * .6;
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', `M0 0 C ${w} ${-L * .22}, ${w * .8} ${-L * .95}, 0 ${-L} C ${-w * .8} ${-L * .95}, ${-w} ${-L * .22}, 0 0Z`);
    p.setAttribute('class', 'rose__petal');
    p.style.setProperty('--o', (0.03 + 0.1 * (1 - t)).toFixed(3));
    g.appendChild(p); petals.push({ el: p, a: k * 137.508, t });
  }
  const notes = $$('.petal-note', sec);
  const stage = $('.rose-stage', sec);
  const clamp = v => Math.min(1, Math.max(0, v));
  const ease = v => 1 - Math.pow(1 - v, 3);
  let target = 0, cur = 0, spin = 0, visible = false;
  const read = () => {
    const vh = window.innerHeight;
    if (isMobile()) { const r = stage.getBoundingClientRect(); return clamp((vh * .95 - r.top) / (r.height + vh * .35)); }
    const r = sec.getBoundingClientRect();
    return clamp((vh * .55 - r.top) / (r.height - vh * .45) * 1.15);
  };
  const onScroll = () => {
    target = read();
    if (!isMobile()) notes.forEach(n => n.classList.toggle('is-on', target >= +n.dataset.at));
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  // no celular as notas aparecem ao entrar na tela
  const nio = new IntersectionObserver(es => es.forEach(e => { if (isMobile() && e.isIntersecting) e.target.classList.add('is-on'); }), { threshold: .4 });
  notes.forEach(n => nio.observe(n));
  const draw = () => {
    if (!visible) return;
    cur += (target - cur) * .07;
    spin += reduce ? 0 : .04;
    petals.forEach(({ el, a, t }) => {
      const local = ease(clamp((cur - (1 - t) * .45) / .55));
      const s = .1 + .9 * local;
      const rot = a + (1 - local) * 140 + spin * (.15 + t * .35);
      el.setAttribute('transform', `rotate(${rot.toFixed(2)}) scale(${s.toFixed(3)})`);
    });
    requestAnimationFrame(draw);
  };
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) requestAnimationFrame(draw); }).observe(stage);
})();

/* ---------------- LINHA DO TEMPO: ODÔMETRO ---------------- */
(function odometer() {
  const sec = $('#historia'); if (!sec) return;
  const TL = [
    { y: 1996, t: 'A devoção que virou nome', d: 'O jovem casal Rita de Cássia e Adalto dá início ao projeto, inspirado em Santa Rita de Cássia.', img: 'maos', cap: 'O começo' },
    { y: 1998, t: 'Dentro do hospital', d: 'Parceria com o Hospital Santa Marta: a partir de abril, começa o atendimento de fisioterapia hospitalar.', img: 'hospitalar', cap: 'Hospital Santa Marta' },
    { y: 2000, t: 'O ambulatório se consolida', d: 'O atendimento ambulatorial ganha força e se torna referência para pacientes de todo o DF.', img: 'ambulatorial', cap: 'Ambulatório' },
    { y: 2012, t: 'Centro Clínico', d: 'Inauguração do Centro Clínico do hospital: 5 boxes, ginásio e hidroterapia com turbilhão.', img: 'cardio', cap: 'Ginásio e turbilhão' },
    { y: 2019, t: 'Rumo à excelência', d: 'Início do projeto de acreditação internacional Qmentum, com a Accreditation Canada.', img: 'rpg', cap: 'Qmentum' },
    { y: 2022, t: 'Diamante, pela primeira vez', d: 'Primeira clínica de fisioterapia da América Latina a receber a Acreditação Qmentum Diamante.', img: 'bola', cap: '1ª da América Latina', gem: true },
    { y: 2026, t: 'Três unidades, um só padrão', d: 'Asa Norte, Taguatinga Sul e Samambaia. E o melhor capítulo ainda está sendo escrito.', now: true, gem: true }
  ];
  const n = TL.length;
  sec.style.setProperty('--n', n);
  const yearEl = $('#odoYear'), media = $('#odoMedia'), rail = $('#odoRail'), text = $('#odoText');
  yearEl.innerHTML = [0, 1, 2, 3].map(() => `<div class="odo__col"><div class="odo__strip">${[...Array(10)].map((_, d) => `<span>${d}</span>`).join('')}</div></div>`).join('');
  const strips = $$('.odo__strip', yearEl);
  media.innerHTML = TL.map((it, i) => it.now
    ? `<figure class="odo__fig odo__fig--now" style="z-index:${i + 1}"><b>30</b><span>anos de cuidado</span></figure>`
    : `<figure class="odo__fig" style="z-index:${i + 1}"><img src="assets/img/${it.img}.jpg" alt="${it.t}" loading="lazy"><figcaption>${it.cap}</figcaption></figure>`).join('');
  const figs = $$('.odo__fig', media);
  rail.innerHTML = TL.map((it, i) => `<li><button data-i="${i}" aria-label="Ir para ${it.y}"><i></i><span>${it.y}</span></button></li>`).join('');
  const btns = $$('button', rail);
  let idx = -1;
  const set = i => {
    if (i === idx) return;
    const first = idx === -1; idx = i;
    const it = TL[i];
    String(it.y).split('').forEach((d, k) => {
      strips[k].style.transitionDelay = (k * .07) + 's';
      strips[k].style.transform = `translateY(${-d * 10}%)`;
    });
    yearEl.classList.toggle('is-gem', !!it.gem);
    figs.forEach((f, k) => f.classList.toggle('is-on', k <= i));
    btns.forEach((b, k) => { b.classList.toggle('is-on', k === i); b.classList.toggle('is-past', k < i); });
    rail.style.setProperty('--p', (i / (n - 1) * 100) + '%');
    $('#odoT').textContent = it.t; $('#odoD').textContent = it.d;
    if (!first) { text.classList.remove('is-swap'); void text.offsetWidth; text.classList.add('is-swap'); }
  };
  const update = () => {
    const r = sec.getBoundingClientRect(), span = r.height - window.innerHeight;
    const p = Math.min(.9999, Math.max(0, -r.top / span));
    set(Math.floor(p * n));
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  set(0); update();
  btns.forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.i, span = sec.offsetHeight - window.innerHeight;
    const y = sec.getBoundingClientRect().top + window.scrollY + span * ((i + .5) / n);
    if (lenis) lenis.scrollTo(y); else window.scrollTo({ top: y, behavior: 'smooth' });
  }));
})();

/* ---------------- DIAL DE ESPECIALIDADES ---------------- */
let dialGo = () => {};
(function dial() {
  const ring = $('#dialRing'), ticks = $('#dialTicks'), labels = $('#dialLabels'), stage = $('#dialStage');
  const img = $('#dialImg'), info = $('.dial__info');
  const N = SPECS.length, step = 360 / N;
  let idx = 0, rot = 0;
  $('#dialTotal').textContent = String(N).padStart(2, '0');
  const ns = 'http://www.w3.org/2000/svg';
  for (let i = 0; i < N * 4; i++) {
    const a = i * step / 4, l = document.createElementNS(ns, 'line');
    const big = i % 4 === 0;
    l.setAttribute('x1', 0); l.setAttribute('x2', 0); l.setAttribute('y1', -268); l.setAttribute('y2', big ? -252 : -260);
    l.setAttribute('class', 'dial__tick'); l.setAttribute('transform', `rotate(${a})`);
    ticks.appendChild(l);
  }
  SPECS.forEach((s, i) => {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('transform', `rotate(${i * step})`);
    const c = document.createElementNS(ns, 'circle');
    c.setAttribute('cx', 0); c.setAttribute('cy', -298); c.setAttribute('r', 8); c.setAttribute('class', 'dial__dot'); c.dataset.i = i;
    const t = document.createElementNS(ns, 'text');
    t.setAttribute('x', 0); t.setAttribute('y', -316); t.setAttribute('text-anchor', 'middle'); t.setAttribute('class', 'dial__label'); t.dataset.i = i;
    t.textContent = s.short;
    g.append(c, t); labels.appendChild(g);
  });
  // pré-carrega imagens
  SPECS.forEach(s => { const im = new Image(); im.src = `assets/img/${s.img}.jpg`; });

  const render = (first) => {
    const s = SPECS[idx];
    $$('.dial__dot', labels).forEach((d, i) => d.classList.toggle('is-on', i === idx));
    $$('.dial__label', labels).forEach((d, i) => d.classList.toggle('is-on', i === idx));
    const apply = () => {
      $('#dialNum').textContent = String(idx + 1).padStart(2, '0');
      $('#dialName').textContent = s.name;
      $('#dialDesc').textContent = s.desc;
      $('#dialTags').innerHTML = s.tags.map(t => `<li>${t}</li>`).join('');
      img.src = `assets/img/${s.img}.jpg`; img.alt = s.name;
      img.classList.remove('is-swap'); info.classList.remove('is-swap');
    };
    if (first) return apply();
    img.classList.add('is-swap'); info.classList.add('is-swap');
    setTimeout(apply, 300);
  };
  const go = (i, first) => {
    idx = ((i % N) + N) % N;
    let target = -idx * step;
    while (target - rot > 180) target -= 360;
    while (target - rot < -180) target += 360;
    rot = target;
    ring.style.transition = '';
    ring.style.transform = `rotate(${rot}deg)`;
    render(first);
  };
  dialGo = id => { const i = SPECS.findIndex(s => s.id === id); if (i >= 0) go(i); };
  go(0, true);
  $('#dialPrev').addEventListener('click', () => go(idx - 1));
  $('#dialNext').addEventListener('click', () => go(idx + 1));
  labels.addEventListener('click', e => { const t = e.target.closest('[data-i]'); if (t) go(+t.dataset.i); });
  $('#dialCta').addEventListener('click', () => openForm({ especialidade: SPECS[idx].name }));
  stage.setAttribute('tabindex', '0');
  stage.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); go(idx + 1); } if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); go(idx - 1); } });

  // arrastar para girar
  let drag = false, startA = 0, startRot = 0, moved = 0;
  const angle = e => { const r = stage.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
  stage.addEventListener('pointerdown', e => {
    if (e.target.closest('[data-i]')) return;
    drag = true; moved = 0; startA = angle(e); startRot = rot; stage.classList.add('is-drag');
    stage.setPointerCapture(e.pointerId); ring.style.transition = 'none';
  });
  stage.addEventListener('pointermove', e => {
    if (!drag) return;
    let d = angle(e) - startA; if (d > 180) d -= 360; if (d < -180) d += 360;
    moved = Math.abs(d); rot = startRot + d; startRot = rot; startA = angle(e);
    ring.style.transform = `rotate(${rot}deg)`;
  });
  const end = () => {
    if (!drag) return; drag = false; stage.classList.remove('is-drag'); ring.style.transition = '';
    const i = Math.round(-rot / step);
    go(i);
  };
  stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
})();

/* ---------------- BÚSSOLA (FINDER) ---------------- */
(function finder() {
  const area = $('#finderArea'), moment = $('#finderMoment'), out = $('#finderResult');
  const sel = { a: null, m: null };
  const MAP = {
    coluna: ['rpg', 'pilates', 'ortopedica'], articulacao: ['ortopedica', 'reumato', 'pilates'], atm: ['atm', 'rpg'],
    cardio: ['resp', 'cardio'], pelve: ['uro', 'pilates'], neuro: ['neuro', 'amb'], inchaco: ['drenagem', 'onco']
  };
  const MOD = { cirurgia: ['ortopedica', 'drenagem'], gestacao: ['uro', 'pilates'], prevencao: ['pilates', 'rpg'], cronica: ['rpg', 'reumato'], recente: ['ortopedica'] };
  const NOTE = {
    recente: 'Quanto antes a avaliação, mais rápida tende a ser a recuperação.',
    cronica: 'Dor persistente merece um olhar global: tratamos a causa, não só o sintoma.',
    cirurgia: 'Traga o relatório do seu cirurgião na primeira consulta.',
    gestacao: 'Conheça também o nosso Curso para Gestantes.',
    prevencao: 'Prevenir é o tratamento mais eficiente que existe.'
  };
  const pick = (box, key) => box.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip', box).forEach(c => c.classList.toggle('is-on', c === b));
    sel[key] = b.dataset.v; show();
  });
  pick(area, 'a'); pick(moment, 'm');
  function show() {
    if (!sel.a || !sel.m) return;
    let ids = [...MAP[sel.a]];
    (MOD[sel.m] || []).forEach(id => { if (!ids.includes(id) && ids.length < 3) ids.push(id); });
    if (sel.m === 'cirurgia' && sel.a === 'inchaco') ids = ['drenagem', 'onco', 'ortopedica'];
    if (sel.m === 'gestacao') ids = ['uro', ...ids.filter(i => i !== 'uro')];
    ids = [...new Set(ids)].slice(0, 3);
    const items = ids.map(id => SPECS.find(s => s.id === id));
    out.innerHTML = `<div class="route">
      <p class="route__lbl">Sua rota sugerida</p>
      <div class="route__list">${items.map(s => `<button class="route__item" data-id="${s.id}"><img src="assets/img/${s.img}.jpg" alt=""><span><b>${s.short === 'R.P.G.' ? 'R.P.G.' : s.name.replace('Fisioterapia ', '')}</b><small>ver no seletor</small></span></button>`).join('')}</div>
      <button class="btn btn--rose" id="finderCta">Agendar avaliação</button>
      <p class="route__note">${NOTE[sel.m]} A indicação final é sempre feita pelo fisioterapeuta na avaliação.</p>
    </div>`;
    $$('.route__item', out).forEach(b => b.addEventListener('click', () => { dialGo(b.dataset.id); scrollToEl($('#especialidades')); }));
    $('#finderCta').addEventListener('click', () => openForm({ especialidade: items[0].name }));
  }
})();

/* ---------------- FACETAS (ACREDITAÇÃO) ---------------- */
(function facets() {
  const gem = $('#bigGem'); if (!gem) return;
  const panel = $('.facet-panel');
  const set = i => {
    $$('.facet', gem).forEach((f, k) => f.classList.toggle('is-on', k === i));
    $('#facetN').textContent = String(i + 1).padStart(2, '0');
    $('#facetTitle').textContent = FACETS[i][0];
    $('#facetText').textContent = FACETS[i][1];
    panel.classList.remove('is-swap'); void panel.offsetWidth; panel.classList.add('is-swap');
  };
  let auto = 0, timer = null, user = false;
  $$('.facet', gem).forEach((f, i) => {
    f.addEventListener('click', () => { user = true; set(i); });
    f.addEventListener('mouseenter', () => { if (window.matchMedia('(hover:hover)').matches) { user = true; set(i); } });
    f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); user = true; set(i); } });
  });
  set(0);
  new IntersectionObserver(es => {
    if (es[0].isIntersecting) {
      gem.classList.add('is-in');
      if (!timer) timer = setInterval(() => { if (user) return; auto = (auto + 1) % 6; set(auto); }, 3200);
    }
  }, { threshold: .3 }).observe(gem);
})();

/* ---------------- CONVÊNIOS ---------------- */
(function plans() {
  const input = $('#planInput'), sug = $('#planSuggest'), res = $('#planResult');
  const list = $('#planList'), allBtn = $('#planAllBtn');
  list.innerHTML = PLANS.map(p => `<div>${p.n}${p.rpg ? ' · <b style="color:#CC3366">RPG</b>' : ''}</div>`).join('');
  allBtn.addEventListener('click', () => { list.hidden = !list.hidden; allBtn.setAttribute('aria-expanded', !list.hidden); allBtn.textContent = list.hidden ? 'Ver lista completa de convênios' : 'Ocultar lista'; if (hasGsap) ScrollTrigger.refresh(); });
  $('#planDatalist').innerHTML = PLANS.map(p => `<option value="${p.n}">`).join('');
  const hl = (n, q) => { const i = norm(n).indexOf(q); if (i < 0 || !q) return n; // destaque aproximado
    const raw = n; let c = 0, s = -1, e = -1;
    for (let k = 0; k < raw.length; k++) { const ch = norm(raw[k]); if (!ch) continue; if (c === i) s = k; c += ch.length; if (c === i + q.length) { e = k + 1; break; } }
    return s >= 0 && e > s ? raw.slice(0, s) + '<mark>' + raw.slice(s, e) + '</mark>' + raw.slice(e) : n; };
  const showResult = p => {
    sug.innerHTML = '';
    if (p) {
      res.innerHTML = `<div class="presult presult--ok"><span class="presult__icon"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><div>
        <h4>Sim! Atendemos ${p.n}.</h4>
        <p>${p.note || 'Disponível em nossas unidades. Confirme a cobertura do seu plano no agendamento.'}</p>
        <div class="tags"><span>Fisioterapia</span>${p.rpg ? '<span>R.P.G.</span>' : ''}</div>
        <button class="btn btn--navy" data-plan="${p.n}">Agendar com ${p.n}</button></div></div>`;
      $('[data-plan]', res).addEventListener('click', () => openForm({ pagamento: 'Convênio', plano: p.n }));
    } else {
      res.innerHTML = `<div class="presult presult--no"><span class="presult__icon"><svg viewBox="0 0 24 24"><path d="M12 7v6M12 17h.01"/></svg></span><div>
        <h4>Não encontramos “${input.value.trim()}” na lista.</h4>
        <p>Nossa lista é atualizada com frequência e também atendemos particular. Fale com a gente para confirmar.</p>
        <button class="btn btn--rose" id="planAsk">Consultar pelo WhatsApp</button></div></div>`;
      $('#planAsk').addEventListener('click', () => openForm({ pagamento: 'Convênio', plano: input.value.trim() }));
    }
  };
  input.addEventListener('input', () => {
    const q = norm(input.value);
    res.innerHTML = '';
    if (!q) { sug.innerHTML = ''; return; }
    const m = PLANS.filter(p => norm(p.n).includes(q)).slice(0, 6);
    sug.innerHTML = m.map(p => `<li><button data-n="${p.n}">${hl(p.n, q)}</button></li>`).join('');
    if (!m.length && q.length >= 3) showResult(null);
  });
  input.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const q = norm(input.value); if (!q) return;
    const p = PLANS.find(p => norm(p.n) === q) || PLANS.find(p => norm(p.n).includes(q));
    showResult(p || null);
  });
  sug.addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (!b) return; input.value = b.dataset.n; showResult(PLANS.find(p => p.n === b.dataset.n)); });
})();

/* ---------------- UNIDADES ---------------- */
(function units() {
  const card = $('#unitCard');
  const status = () => {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    const wd = parts.find(p => p.type === 'weekday').value, h = +parts.find(p => p.type === 'hour').value % 24, m = +parts.find(p => p.type === 'minute').value;
    const weekday = !['Sat', 'Sun'].includes(wd), mins = h * 60 + m;
    if (weekday && mins >= 480 && mins < 1080) return { open: true, txt: 'Aberto agora · até 18h' };
    if (weekday && mins < 480) return { open: false, txt: 'Abre hoje às 8h' };
    return { open: false, txt: wd === 'Fri' || wd === 'Sat' || wd === 'Sun' ? 'Fechado · abre segunda às 8h' : 'Fechado · abre amanhã às 8h' };
  };
  const set = i => {
    const u = UNITS[i], st = status();
    $$('.utab').forEach(t => t.classList.toggle('is-on', +t.dataset.u === i));
    $$('.pin').forEach(p => p.classList.toggle('is-on', +p.dataset.u === i));
    card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';
    card.innerHTML = `
      <span class="ucard__status ${st.open ? 'is-open' : ''}"><i></i>${st.txt}</span>
      <h3>${u.name}</h3>
      <p class="ucard__addr">${u.addr}</p>
      <div class="ucard__meta">
        <div><small>Telefone</small><a href="tel:${u.telHref}">${u.tel}</a></div>
        <div><small>WhatsApp</small><span>${u.waTxt}</span></div>
        <div><small>Horário</small><span>Seg. a sex., 8h às 18h</span></div>
        <div><small>Referência</small><span>${u.ref}</span></div>
      </div>
      <div class="ucard__btns">
        <button class="btn btn--rose" data-unit-form="${i}">Agendar nesta unidade</button>
        <a class="btn btn--ghost" href="${u.maps}" target="_blank" rel="noopener">Como chegar</a>
      </div>`;
    $('[data-unit-form]', card).addEventListener('click', () => openForm({ unidade: String(i) }));
  };
  $$('.utab').forEach(t => t.addEventListener('click', () => set(+t.dataset.u)));
  $$('.pin').forEach(p => p.addEventListener('click', () => set(+p.dataset.u)));
  // grade do mapa
  const g = $('.map__grid'), ns = 'http://www.w3.org/2000/svg';
  for (let x = 0; x <= 520; x += 40) { const l = document.createElementNS(ns, 'line'); l.setAttribute('x1', x); l.setAttribute('x2', x); l.setAttribute('y1', 0); l.setAttribute('y2', 420); g.appendChild(l); }
  for (let y2 = 0; y2 <= 420; y2 += 40) { const l = document.createElementNS(ns, 'line'); l.setAttribute('y1', y2); l.setAttribute('y2', y2); l.setAttribute('x1', 0); l.setAttribute('x2', 520); g.appendChild(l); }
  set(0);
})();

/* ---------------- GSAP: stack + parallax ---------------- */
if (hasGsap) {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add('(min-width: 769px)', () => {
    const cards = $$('.scard');
    cards.forEach((c, i) => {
      c.style.zIndex = i + 1;
      if (i === cards.length - 1) return;
      // ao ir para trás, o cartão só recua e desfoca levemente
      gsap.fromTo(c, { scale: 1, filter: 'blur(0px)' }, { scale: .94, filter: 'blur(5px)', ease: 'none',
        scrollTrigger: { trigger: cards[i + 1], start: 'top 85%', end: 'top 130px', scrub: true, invalidateOnRefresh: true } });
    });

    gsap.to('.hero__photo img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    return () => {};
  });
  gsap.utils.toArray('.sec-title').forEach(t => gsap.from(t, { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: t, start: 'top 88%' } }));
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/* ---------------- FORMULÁRIO (MODAL) ---------------- */
const modal = $('#modal'), form = $('#leadForm'), steps = $$('.mstep', form), dots = $$('#mSteps li');
const back = $('#mBack'), next = $('#mNext'), done = $('#mDone'), navBox = $('#mNav');
const data = {};
let cur = 0, lastFocus = null;
const presetKeys = new Set();
$('.modal__panel').setAttribute('data-lenis-prevent', '');

// opções de especialidade
const espBox = $('[data-name="especialidade"]');
espBox.innerHTML = [...SPECS.map(s => s.name), 'Ventosaterapia', 'Curso para gestantes', 'Ainda não sei, quero orientação']
  .map(n => `<button type="button" class="mopt" data-v="${n}">${n.replace('Fisioterapia ', '').replace(' — Reeducação Postural Global', '')}</button>`).join('');

$$('.mopts', form).forEach(box => box.addEventListener('click', e => {
  const b = e.target.closest('.mopt'); if (!b) return;
  $$('.mopt', box).forEach(o => o.classList.toggle('is-on', o === b));
  data[box.dataset.name] = b.dataset.v;
  if (box.dataset.name === 'pagamento') { const pl = $('#fPlano'); pl.hidden = b.dataset.v !== 'Convênio'; if (!pl.hidden) pl.focus(); }
  const err = $(`[data-err="${cur}"]`); if (err) err.classList.remove('is-on');
  // avança sozinho nas etapas de escolha única
  if (['especialidade', 'momento', 'unidade'].includes(box.dataset.name)) setTimeout(() => go(cur + 1), 260);
}));

function preset(p = {}) {
  presetKeys.clear(); Object.keys(p).forEach(k => presetKeys.add(k));
  Object.entries(p).forEach(([k, v]) => {
    if (k === 'plano') { $('#fPlano').value = v; $('#fPlano').hidden = false; data.plano = v; return; }
    const box = $(`[data-name="${k}"]`, form); if (!box) return;
    const opt = $$('.mopt', box).find(o => o.dataset.v === v || o.dataset.v === String(v));
    if (opt) { $$('.mopt', box).forEach(o => o.classList.toggle('is-on', o === opt)); data[k] = opt.dataset.v; }
    else if (k === 'especialidade') { data[k] = v; }
  });
}
function resetForm() {
  Object.keys(data).forEach(k => delete data[k]);
  form.reset(); $$('.mopt', form).forEach(o => o.classList.remove('is-on'));
  $('#fPlano').hidden = true; $$('.merr', form).forEach(e => e.classList.remove('is-on'));
  done.hidden = true; form.hidden = false; go(0, true);
}
function openForm(p) {
  lastFocus = document.activeElement;
  resetForm(); preset(p);
  modal.hidden = false; document.body.classList.add('is-locked'); if (lenis) lenis.stop();
  setTimeout(() => $('#fNome').focus(), 150);
}
function closeForm() {
  modal.hidden = true; document.body.classList.remove('is-locked'); if (lenis) lenis.start();
  if (lastFocus) lastFocus.focus();
}
window.openForm = openForm;

$$('[data-open-form]').forEach(b => b.addEventListener('click', () => openForm(b.dataset.esp ? { especialidade: b.dataset.esp } : {})));
$$('[data-close]', modal).forEach(b => b.addEventListener('click', closeForm));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeForm(); });

function valid(i) {
  if (i === 0) { data.nome = $('#fNome').value.trim(); return data.nome.length >= 2; }
  if (i === 1) return !!data.especialidade;
  if (i === 2) return !!data.momento;
  if (i === 3) return data.unidade !== undefined;
  if (i === 4) { data.plano = $('#fPlano').value.trim(); return !!data.pagamento && !!data.periodo; }
  return true;
}
function go(i, silent) {
  if (i > cur && !valid(cur)) { $(`[data-err="${cur}"]`).classList.add('is-on'); return; }
  // pula etapas já respondidas por atalhos (ex.: especialidade vinda do site)
  if (!silent && i > cur) {
    if (i === 1 && presetKeys.has('especialidade') && data.especialidade) i = 2;
    if (i === 3 && presetKeys.has('unidade') && data.unidade !== undefined) i = 4;
  }
  if (i >= steps.length) return finish();
  cur = Math.max(0, i);
  steps.forEach((s, k) => s.classList.toggle('is-on', k === cur));
  dots.forEach((d, k) => d.classList.toggle('is-done', k <= cur));
  back.disabled = cur === 0;
  next.textContent = cur === steps.length - 1 ? 'Enviar para o WhatsApp' : 'Continuar';
}
next.addEventListener('click', () => go(cur + 1));
back.addEventListener('click', () => { cur = Math.max(0, cur - 1); go(cur, true); });
$('#fNome').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go(1); } });
form.addEventListener('submit', e => e.preventDefault());

function buildLink() {
  const u = UNITS[+data.unidade || 0];
  const atend = data.pagamento === 'Convênio' ? `Convênio${data.plano ? ' — ' + data.plano : ''}` : 'Particular';
  const msg = [
    `Olá! Vim pelo site da Fisioterapia Santa Rita e gostaria de agendar uma avaliação.`,
    ``,
    `*Nome:* ${data.nome}`,
    `*Interesse:* ${data.especialidade}`,
    `*Momento:* ${data.momento}`,
    `*Unidade:* ${u.name}`,
    `*Atendimento:* ${atend}`,
    `*Melhor período:* ${data.periodo}`
  ].join('\n');
  return { url: `https://wa.me/${u.wa}?text=${encodeURIComponent(msg)}`, u };
}
function finish() {
  if (!valid(4)) { $('[data-err="4"]').classList.add('is-on'); return; }
  const { url, u } = buildLink();
  dots.forEach(d => d.classList.add('is-done'));
  form.hidden = true; done.hidden = false;
  $('#doneTitle').textContent = `Tudo certo, ${data.nome.split(' ')[0]}!`;
  $('#doneText').textContent = `Abrimos o WhatsApp da unidade ${u.name} com a sua mensagem pronta. Se a janela não abriu, use o botão abaixo.`;
  $('#waAgain').href = url;
  window.open(url, '_blank', 'noopener');
}
$('#mRestart').addEventListener('click', () => resetForm());

})();
