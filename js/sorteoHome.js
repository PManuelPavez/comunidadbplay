// =========================================================
// HOME · bloque "Sorteo de fin de año" (prioridad del home).
// El markup está en index.html; acá solo se vive el countdown
// y se apunta el WhatsApp al número vigente de la provincia.
// =========================================================
import { SORTEO, sorteoWaLink, countdownText } from "./sorteo/config.js";

export function initSorteoHome() {
  const cd = document.getElementById("xsCountdown");
  if (cd) {
    const tick = () => { cd.textContent = countdownText(SORTEO.cierre); };
    tick();
    setInterval(tick, 30_000);
  }
  document.querySelectorAll("[data-xs-cierre-label]").forEach((el) => { el.textContent = SORTEO.cierreLabel; });
}

export function setSorteoHomeWhatsapp(num) {
  const wa = document.getElementById("xsWa");
  if (wa && num) wa.href = sorteoWaLink(num);
}
