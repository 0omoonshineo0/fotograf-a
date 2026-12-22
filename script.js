
/* Si agregas fotos, solo cambia el número "total" */
const categorias = [
  { nombre: 'Ciudad',        base: 'ciudad-',    total: 15, cifras: 3 },
  { nombre: 'Fauna y flora', base: 'fauna-',     total: 35, cifras: 3 },
  { nombre: 'Producto',      base: 'PRODUCTO-',  total: 10, cifras: 1 },
  { nombre: 'Reportaje',     base: 'REPORTAJE-', total: 11, cifras: 3 },
  { nombre: 'Retratos',      base: 'RETRATO-',   total: 28, cifras: 1 },
  { nombre: 'FX',            base: 'MFX-',       total: 11, cifras: 3 }
];
const carpeta = 'galeria/';
const tipos = ['avif', 'jpg', 'jpeg', 'png', 'webp', 'AVIF', 'JPG'];
const $ = s => document.querySelector(s);
const muro = $('#muro');
let actual = 0;

function mostrar(filtro) {
  muro.textContent = '';
  categorias.filter(c => filtro === 'Todo' || c.nombre === filtro).forEach(c => {
    const tablero = document.createElement('section');
    tablero.className = 'tablero';
    const titulo = document.createElement('h2');
    titulo.textContent = c.nombre;
    const fotos = document.createElement('div');
    fotos.className = 'fotos';
    tablero.append(titulo, fotos);
    muro.appendChild(tablero);
    for (let n = 1; n <= c.total; n++) {
      const ruta = carpeta + c.base + String(n).padStart(c.cifras, '0') + '.';
      const boton = document.createElement('button');
      const img = document.createElement('img');
      let t = 0;
      img.alt = c.nombre + ' ' + n;
      img.loading = 'lazy';
      img.onload = () => boton.style.minHeight = '0';
      img.onerror = () => { if (++t < tipos.length) img.src = ruta + tipos[t]; else { boton.className = 'vacio'; boton.disabled = true; boton.textContent = c.base + String(n).padStart(c.cifras, '0'); } };
      img.src = ruta + tipos[0];
      boton.appendChild(img);
      boton.onclick = () => abrir(llenas().indexOf(boton));
      fotos.appendChild(boton);
    }
  });
  document.querySelectorAll('#filtros button').forEach(b => b.setAttribute('aria-pressed', b.textContent === filtro));
}

const llenas = () => [...muro.querySelectorAll('.fotos button:not(.vacio)')];

function abrir(i) {
  const lista = llenas();
  const total = lista.length;
  actual = (i + total) % total;
  const img = lista[actual].querySelector('img');
  $('#grande').src = img.src;
  $('#grande').alt = img.alt;
  $('#ampliada').hidden = false;
  document.body.style.overflow = 'hidden';
}
function cerrar() { $('#ampliada').hidden = true; document.body.style.overflow = ''; }

['Todo', ...categorias.map(c => c.nombre)].forEach(nombre => {
  const b = document.createElement('button');
  b.textContent = nombre;
  b.onclick = () => mostrar(nombre);
  $('#filtros').appendChild(b);
});
$('#cerrar').onclick = cerrar;
$('#antes').onclick = () => abrir(actual - 1);
$('#despues').onclick = () => abrir(actual + 1);
$('#ampliada').onclick = e => { if (e.target.id === 'ampliada') cerrar(); };
addEventListener('keydown', e => {
  if ($('#ampliada').hidden) return;
  if (e.key === 'Escape') cerrar();
  if (e.key === 'ArrowLeft') abrir(actual - 1);
  if (e.key === 'ArrowRight') abrir(actual + 1);
});
mostrar('Todo');
