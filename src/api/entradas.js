// =====================================================================
// api/entradas.js — LLAMADAS DE ENTRADAS DE MERCADERIA (solo admin)
// Backend: routes/entradas.routes.js -> controllers/entradas.controller.js
// Lo usa: pages/Entradas
// =====================================================================
import { peticion } from './cliente'

export const entradasApi = {
  listar: () => peticion('/entradas'),                                     // GET  /api/entradas
  crear: (datos) => peticion('/entradas', { method: 'POST', body: datos }), // POST /api/entradas
}
