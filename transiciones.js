/* ===================== CARRUSEL PRODUCTOS ===================== */

const track    = document.getElementById('track');
const dotsEl   = document.getElementById('dots');
const slides   = track.querySelectorAll('.slide');
const total    = slides.length;
const visible  = 4;   /* Productos visibles a la vez */
const pages    = Math.ceil(total / visible);
let current    = 0;
let autoTimer  = null;
const INTERVAL = 2500; /* ms entre avances automáticos */

/* ── Crear puntos de navegación ── */
for (let i = 0; i < pages; i++) {
  const d = document.createElement('button');
  d.className = 'dot' + (i === 0 ? ' active' : '');
  d.setAttribute('aria-label', 'Ir al grupo ' + (i + 1));
  d.onclick = () => { goTo(i); resetAuto(); };
  dotsEl.appendChild(d);
}

/* ── Mover de 1 slide en 1 slide (scroll suave continuo) ── */
function goTo(n) {
  /* Clamp para no salirse del rango */
  current = ((n % total) + total) % total;

  /* Cada slide ocupa (100 / visible)% del ancho visible */
  const pct = (100 / visible) * current;
  track.style.transform = 'translateX(-' + pct + '%)';

  /* Actualizar dot activo según página */
  const activePage = Math.floor(current / visible) % pages;
  dotsEl.querySelectorAll('.dot').forEach((d, i) =>
    d.classList.toggle('active', i === activePage)
  );
}

/* ── Auto-avance de 1 en 1 ── */
function startAuto() {
  autoTimer = setInterval(() => goTo(current + 1), INTERVAL);
}

function resetAuto() {
  clearInterval(autoTimer);
  startAuto();
}

/* ── Arrastre con mouse ── */
let startX = 0;

track.addEventListener('mousedown', e => {
  startX = e.clientX;
  clearInterval(autoTimer);
});

track.addEventListener('mouseup', e => {
  const diff = startX - e.clientX;
  if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
  resetAuto();
});

/* ── Swipe táctil ── */
track.addEventListener('touchstart', e => {
  startX = e.touches[0].clientX;
  clearInterval(autoTimer);
}, { passive: true });

track.addEventListener('touchend', e => {
  const diff = startX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
  resetAuto();
});

/* ── Pausa al pasar el mouse ── */
track.addEventListener('mouseenter', () => clearInterval(autoTimer));
track.addEventListener('mouseleave', () => startAuto());

/* ── Iniciar ── */
startAuto();