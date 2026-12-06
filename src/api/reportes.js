// =====================================================================
// api/reportes.js — RESUMEN DEL PANEL DE INICIO
// Backend: routes/reportes.routes.js -> controllers/reportes.controller.js
// Lo usa: pages/Inicio
// =====================================================================
import { peticion } from './cliente'

export const reportesApi = {
  // GET /api/reportes/resumen?desde=<inicio del dia>
  resumen: (desde) => peticion('/reportes/resumen', { params: { desde } }),
}
