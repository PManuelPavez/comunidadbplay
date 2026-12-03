// =========================================================
// FIESTAS — activa la capa de temporada (css/fiestas.css).
// Se enciende sola del 1/12 al 6/1 (Reyes) y se apaga sola.
// Para previsualizar fuera de fecha: ?fiestas=1  (forzar off: ?fiestas=0).
// =========================================================

function isSeason(d = new Date()) {
  const m = d.getMonth(); // 0 = enero
  return m === 11 || (m === 0 && d.getDate() <= 6);
}

function isEnabled() {
  const q = new URLSearchParams(location.search).get("fiestas");
  if (q === "1") return true;
  if (q === "0") return false;
  return isSeason();
}

export function initFiestas() {
  if (!isEnabled() || document.documentElement.classList.contains("theme-fiestas")) return;
  document.documentElement.classList.add("theme-fiestas");

  // Antes de Navidad saluda por las fiestas; después, por el año nuevo.
  const now = new Date();
  const nextYear = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
  const greeting = now.getMonth() === 11 && now.getDate() < 26
    ? "Felices fiestas"
    : `Feliz ${nextYear}`;

  const snow = document.createElement("div");
  snow.className = "fiestas-snow";
  snow.setAttribute("aria-hidden", "true");
  document.body.prepend(snow);

  const header = document.querySelector(".site-header");
  if (header) {
    // Fuera de sorteo.html la franja lleva al Sorteo de fin de año.
    const onSorteo = /sorteo\.html$/.test(location.pathname);
    const strip = document.createElement(onSorteo ? "div" : "a");
    strip.className = "fiestas-strip";
    if (!onSorteo) strip.href = "sorteo.html";
    strip.innerHTML = onSorteo
      ? `<i class="fiestas-star" aria-hidden="true">✦</i>${greeting}<span> · Gracias por elegirnos este año</span><i class="fiestas-star" aria-hidden="true">✦</i>`
      : `<i class="fiestas-star" aria-hidden="true">✦</i>${greeting}<span> · Participá del Sorteo de fin de año</span><b class="fiestas-strip__cta">Ver premios →</b>`;
    header.before(strip);
  }

  const footBrand = document.querySelector(".bp-footer .bp-foot-text");
  if (footBrand) {
    const p = document.createElement("p");
    p.className = "fiestas-foot";
    p.textContent = `${greeting} de parte de todo el equipo.`;
    footBrand.after(p);
  }
}
