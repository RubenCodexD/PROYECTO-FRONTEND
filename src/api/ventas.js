// =====================================================================
// api/ventas.js — LLAMADAS DE VENTAS
// Backend: routes/ventas.routes.js -> controllers/ventas.controller.js
// Lo usan: pages/NuevaVenta, Ventas, VentaDetalle
// =====================================================================
import { peticion } from './cliente'

export const ventasApi = {
  listar: (params) => peticion('/ventas', { params }), // GET /api/ventas?desde=...&hasta=...
  obtener: (id) => peticion(`/ventas/${id}`),           // GET /api/ventas/7
  // POST /api/ventas  items: [{ producto_id, cantidad }]  (SIN precio: lo pone el backend)
  crear: (items) => peticion('/ventas', { method: 'POST', body: { items } }),
}
