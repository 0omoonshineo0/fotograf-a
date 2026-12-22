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

categorias.forEach((c, i) => {
  const tablero = document.createElement('section');
  tablero.className = 'tablero vidrio ' + c.patron;
  tablero.id = 'cat' + i;
  tablero.innerHTML = `<h2>${c.nombre}</h2><button class="flecha izq" aria-label="Anteriores">‹</button><div class="marco"></div><button class="flecha der" aria-label="Siguientes">›</button>`;
  $('#muro').appendChild(tablero);

  const enlace = document.createElement('a');
  enlace.href = '#cat' + i;
  enlace.textContent = c.nombre;
  $('#menu').appendChild(enlace);

  const marco = tablero.querySelector('.marco');
  let inicio = 0, reloj;

  function pintar() {
    marco.textContent = '';
    for (let j = 0; j < c.cupos; j++) {
      const n = (inicio + j) % c.total;
      const foto = document.createElement('button');
      foto.className = 'foto';
      const img = document.createElement('img');
      poner(img, c, n, () => { foto.textContent = nombreDe(c, n); });
      foto.appendChild(img);
      foto.onclick = () => abrir(c, n);
      marco.appendChild(foto);
    }
  }
  function girar(d) {
    inicio = (inicio + d * c.cupos + c.total) % c.total;
    pintar();
  }
  function reiniciar() {
    clearInterval(reloj);
    if (!quieto) reloj = setInterval(() => { if (!abierta && !document.hidden) girar(1); }, SEGUNDOS * 1000);
  }
  tablero.querySelector('.izq').onclick = () => { girar(-1); reiniciar(); };
  tablero.querySelector('.der').onclick = () => { girar(1); reiniciar(); };
  pintar();
  reiniciar();
});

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
