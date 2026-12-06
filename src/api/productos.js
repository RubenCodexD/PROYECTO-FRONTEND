// =====================================================================
// api/productos.js — LLAMADAS DEL CRUD DE PRODUCTOS
// Backend: routes/productos.routes.js -> controllers/productos.controller.js
// Lo usan: pages/Productos, ProductoFormulario, StockBajo, NuevaVenta, Entradas, Inicio
// =====================================================================
import { peticion } from './cliente'

export const productosApi = {
  listar: (params) => peticion('/productos', { params }),           // GET    /api/productos?buscar=...
  stockBajo: () => peticion('/productos/stock-bajo'),               // GET    /api/productos/stock-bajo
  obtener: (id) => peticion(`/productos/${id}`),                    // GET    /api/productos/5
  crear: (datos) => peticion('/productos', { method: 'POST', body: datos }),            // POST   (admin)
  actualizar: (id, datos) => peticion(`/productos/${id}`, { method: 'PUT', body: datos }), // PUT (admin)
  eliminar: (id) => peticion(`/productos/${id}`, { method: 'DELETE' }),                 // DELETE (admin)
}
