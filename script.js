/* Cada categoría es un carrusel. Si agregas fotos, cambia "total". */
const categorias = [
  { nombre: 'Retratos',      base: 'RETRATO-',   total: 28, cifras: 1, patron: 'alto',       cupos: 2 },
  { nombre: 'Ciudad',        base: 'ciudad-',    total: 15, cifras: 3, patron: 'par f1',     cupos: 2 },
  { nombre: 'Producto',      base: 'PRODUCTO-',  total: 10, cifras: 1, patron: 'par f2',     cupos: 2 },
  { nombre: 'FX',            base: 'MFX-',       total: 11, cifras: 3, patron: 'par f3',     cupos: 2 },
  { nombre: 'Fauna y flora', base: 'fauna-',     total: 35, cifras: 3, patron: 'tres',       cupos: 3 },
  { nombre: 'Reportaje',     base: 'REPORTAJE-', total: 11, cifras: 3, patron: 'grande',     cupos: 3 }
];
const SEGUNDOS = 10;
const tipos = ['avif', 'jpg', 'jpeg', 'png', 'webp', 'AVIF', 'JPG'];
const $ = s => document.querySelector(s);
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const nombreDe = (c, n) => c.base + String(n + 1).padStart(c.cifras, '0');
let abierta = null;

/* carga la foto probando cada extensión */
function poner(img, c, n, fallo) {
  let t = 0;
  const ruta = 'galeria/' + nombreDe(c, n) + '.';
  img.alt = c.nombre + ' ' + (n + 1);
  img.onerror = () => { if (++t < tipos.length) img.src = ruta + tipos[t]; else if (fallo) fallo(); };
  img.src = ruta + tipos[0];
}

function llenar(slot, c, n) {
  n = (n + c.total) % c.total;
  const img = document.createElement('img');
  slot.textContent = '';
  slot.appendChild(img);
  poner(img, c, n, () => { slot.textContent = nombreDe(c, n); });
  slot.onclick = () => abrir(c, n);
}
const cada = f => { if (!quieto) return setInterval(() => { if (!abierta && !document.hidden) f(); }, SEGUNDOS * 1000); };

/* cada recuadro con data-cat es un carrusel */
document.querySelectorAll('[data-cat]').forEach(sec => {
  const c = categorias[sec.dataset.cat];
  const slots = [...sec.querySelectorAll('.slot')];
  const puntos = [...sec.querySelectorAll('.puntos i')];
  const paso = puntos.length ? 1 : slots.length;
  let inicio = 0, reloj;
  const pintar = () => {
    slots.forEach((slot, i) => llenar(slot, c, inicio + i));
    puntos.forEach((p, i) => p.classList.toggle('activo', i === inicio % puntos.length));
  };
  const girar = d => { inicio = (inicio + d * paso + c.total) % c.total; pintar(); };
  const reiniciar = () => { clearInterval(reloj); reloj = cada(() => girar(1)); };
  sec.querySelectorAll('.flecha').forEach(f => f.onclick = () => { girar(Number(f.dataset.d)); reiniciar(); });
  pintar();
  reiniciar();
});

/* foto al azar de la portada */
function alAzar() {
  const c = categorias[Math.floor(Math.random() * categorias.length)];
  llenar($('.azar'), c, Math.floor(Math.random() * c.total));
}
alAzar();
cada(alAzar);

/* curvas que encajan (solo en computador) */
function forma(el, puntos, r = 24) {
  let d = '';
  puntos.forEach((p, i) => {
    const hacia = q => {
      const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy);
      return [p[0] + dx / l * r, p[1] + dy / l * r];
    };
    const a = hacia(puntos[(i + puntos.length - 1) % puntos.length]);
    const b = hacia(puntos[(i + 1) % puntos.length]);
    d += `${i ? 'L' : 'M'}${a} Q${p} ${b} `;
  });
  el.style.clipPath = `path('${d}Z')`;
}
function recortar() {
  const celular = matchMedia('(max-width: 800px)').matches;
  document.querySelectorAll('.p').forEach(el => {
    if (celular) { el.style.clipPath = ''; return; }
    const W = el.offsetWidth, H = el.offsetHeight;
    const T = el.parentElement.clientWidth - 32;
    if (el.classList.contains('banner')) {
      const x = T * .42 + 16, y = 240;
      forma(el, [[0,0],[W,0],[W,H],[x,H],[x,y],[0,y]]);
    } else if (el.classList.contains('ele')) {
      const t = T * 44 / 98, y = 196;
      forma(el, [[0,0],[t,0],[t,y],[W,y],[W,H],[0,H]]);
    } else if (el.classList.contains('gancho')) {
      const x = T * 20 / 98 + 16, y = 180;
      forma(el, [[0,0],[W,0],[W,H],[x,H],[x,y],[0,y]]);
    } else {
      const y = H - 50, a = W * .22, b = W * .78;
      forma(el, [[0,0],[W,0],[W,y],[b,y],[b,H],[a,H],[a,y],[0,y]]);
    }
  });
}
const medidor = new ResizeObserver(recortar);
document.querySelectorAll('.p').forEach(el => medidor.observe(el));
addEventListener('resize', recortar);

/* foto ampliada */
function abrir(c, n) {
  abierta = { c, n: (n + c.total) % c.total };
  poner($('#grande'), c, abierta.n);
  $('#ampliada').hidden = false;
  document.body.style.overflow = 'hidden';
}
function cerrar() {
  abierta = null;
  $('#ampliada').hidden = true;
  document.body.style.overflow = '';
}
const mover = d => abrir(abierta.c, abierta.n + d);
$('#cerrar').onclick = cerrar;
$('#antes').onclick = () => mover(-1);
$('#despues').onclick = () => mover(1);
$('#ampliada').onclick = e => { if (e.target.id === 'ampliada') cerrar(); };
addEventListener('keydown', e => {
  if (!abierta) return;
  if (e.key === 'Escape') cerrar();
  if (e.key === 'ArrowLeft') mover(-1);
  if (e.key === 'ArrowRight') mover(1);
});

/* estela de estrellas, como en la principal */
let ultima = 0;
addEventListener('pointermove', e => {
  if (quieto || e.pointerType !== 'mouse' || e.timeStamp - ultima < 60) return;
  ultima = e.timeStamp;
  const s = document.createElement('span');
  s.className = 'chispa';
  s.textContent = '✦';
  s.style.left = e.clientX + 8 + 'px';
  s.style.top = e.clientY + 8 + 'px';
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 800);
});
