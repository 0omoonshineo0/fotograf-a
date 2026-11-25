/* LUNARIA ATELIER: 10 FILAS × 20 TARJETAS */
const colecciones = [
  { titulo: "Piezas que cuentan historias", descripcion: "Nuestra colección", nombre: "Colección I" },
  { titulo: "Detalles de otro mundo", descripcion: "Pequeños universos", nombre: "Colección II" },
  { titulo: "Naturaleza imaginada", descripcion: "Inspiración botánica", nombre: "Colección III" },
  { titulo: "Colores y formas", descripcion: "Exploraciones visuales", nombre: "Colección IV" },
  { titulo: "Arte para contemplar", descripcion: "Obras seleccionadas", nombre: "Colección V" },
  { titulo: "Objetos extraordinarios", descripcion: "Diseño y creación", nombre: "Colección VI" },
  { titulo: "Mundos oníricos", descripcion: "Entre sueños", nombre: "Colección VII" },
  { titulo: "Archivo visual", descripcion: "Memorias y fragmentos", nombre: "Colección VIII" },
  { titulo: "Universos ilustrados", descripcion: "Imágenes y relatos", nombre: "Colección IX" },
  { titulo: "Últimas exploraciones", descripcion: "Nuevas piezas", nombre: "Colección X" }
];

const galleryRows = document.getElementById("galleryRows");

colecciones.forEach((coleccion, rowIndex) => {
  const numeroFila = rowIndex + 1;
  const section = document.createElement("section");
  section.className = "gallery-row";
  section.id = `fila-${numeroFila}`;

  section.innerHTML = `
    <div class="row-heading">
      <div class="row-heading-left">
        <span class="row-kicker">${coleccion.descripcion}</span>
        <h2 class="row-title">${coleccion.titulo}</h2>
      </div>
      <a href="#fila-${numeroFila}" class="row-see-all">Ver colección <span>→</span></a>
    </div>
    <div class="row-carousel">
      <button class="row-arrow row-arrow-left" type="button" aria-label="Ver elementos anteriores">‹</button>
      <div class="row-viewport"><div class="row-track"></div></div>
      <button class="row-arrow row-arrow-right" type="button" aria-label="Ver elementos siguientes">›</button>
    </div>
  `;

  const track = section.querySelector(".row-track");

  for (let itemIndex = 1; itemIndex <= 20; itemIndex++) {
    const card = document.createElement("article");
    card.className = "gallery-card";
    const nombreImagen = `media/fila${numeroFila}-${String(itemIndex).padStart(2, "0")}.jpg`;

    card.innerHTML = `
      <div class="card-image">
        <img src="${nombreImagen}" alt="${coleccion.titulo} ${itemIndex}" loading="lazy">
      </div>
      <div class="card-info">
        <div class="card-text">
          <h3 class="card-title">Pieza ${String(itemIndex).padStart(2, "0")}</h3>
          <p class="card-subtitle">${coleccion.nombre}</p>
        </div>
        <a href="${nombreImagen}" class="card-link" aria-label="Ver pieza ${itemIndex}" target="_blank" rel="noopener">↗</a>
      </div>
    `;

    const img = card.querySelector("img");
    img.addEventListener("error", () => card.querySelector(".card-image").classList.add("image-missing"));
    track.appendChild(card);
  }

  galleryRows.appendChild(section);

  const viewport = section.querySelector(".row-viewport");
  const leftArrow = section.querySelector(".row-arrow-left");
  const rightArrow = section.querySelector(".row-arrow-right");

  function cantidadDesplazamiento() {
    const card = track.querySelector(".gallery-card");
    if (!card) return viewport.clientWidth;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    return (card.getBoundingClientRect().width + gap) * 3;
  }

  leftArrow.addEventListener("click", () => {
    viewport.scrollBy({ left: -cantidadDesplazamiento(), behavior: "smooth" });
  });

  rightArrow.addEventListener("click", () => {
    viewport.scrollBy({ left: cantidadDesplazamiento(), behavior: "smooth" });
  });

  function actualizarFlechas() {
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    leftArrow.disabled = viewport.scrollLeft <= 5;
    rightArrow.disabled = viewport.scrollLeft >= maxScroll - 5;
  }

  viewport.addEventListener("scroll", actualizarFlechas);
  window.addEventListener("resize", actualizarFlechas);
  setTimeout(actualizarFlechas, 100);
});

/* Menú móvil */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("active"));
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("active"));
  });
}
