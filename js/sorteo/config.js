// =========================================================
// SORTEO · configuración de la edición vigente (fuente única).
// La usan el home (js/sorteoHome.js) y sorteo.html (content.js).
// Para una edición nueva: cambiar acá nombre, fechas y premios.
//
// Supabase (`contenido_dinamico`, slug='sorteo') sigue pudiendo
// pisar estos valores, pero SOLO si su draw_end está vigente: una
// fila vieja/vencida se ignora y manda esta config.
// =========================================================
import { WHATSAPP_FALLBACK } from "../config.js";

export const SORTEO = {
  slug: "SORTEO_FIN_DE_ANIO_2026",
  kicker: "Sorteo de fin de año",
  titulo: "Sumá puntos y cerrá el año ganando",
  // Lanzamiento y cierre de la tabla (hora Argentina).
  inicio: "2026-12-01T00:00:00-03:00",
  cierre: "2026-12-31T23:59:00-03:00",
  cierreLabel: "31 de diciembre",
  premios: [
    { rank: "1° premio", monto: "$100.000", tier: "gold" },
    { rank: "2° premio", monto: "$50.000", tier: "silver" },
    { rank: "3° al 8° puesto", monto: "$10.000 c/u", tier: "bronze" },
  ],
  puntos: [
    { accion: "Referido válido", pts: 30, top: true },
    { accion: "Depósito en día de promoción", pts: 15 },
    { accion: "Depósito común de $10.000", pts: 10 },
    { accion: "Seguir el canal", pts: 5 },
  ],
  waText: "Hola, quiero participar del SORTEO DE FIN DE AÑO de Bplay",
};

export const sorteoWaLink = (num = WHATSAPP_FALLBACK) =>
  `https://wa.me/${String(num).replace(/\D/g, "")}?text=${encodeURIComponent(SORTEO.waText)}`;

// Texto del countdown al cierre de la tabla.
export function countdownText(endStr = SORTEO.cierre, now = Date.now()) {
  const end = new Date(endStr);
  if (Number.isNaN(end.getTime())) return "Próximamente";
  const diff = end - now;
  if (diff <= 0) return "Tabla cerrada";
  const m = Math.floor(diff / 60000);
  const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), min = m % 60;
  return d > 0 ? `${d}d ${h}h ${min}m` : `${h}h ${min}m`;
}
