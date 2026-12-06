// =====================================================================
// api/categorias.js — LLAMADAS DE CATEGORIAS
// Backend: routes/categorias.routes.js -> controllers/categorias.controller.js
// Lo usan: pages/Categorias, Productos, ProductoFormulario
// =====================================================================
import { peticion } from './cliente'

export const categoriasApi = {
  listar: () => peticion('/categorias'),                                                   // GET
  crear: (datos) => peticion('/categorias', { method: 'POST', body: datos }),              // POST   (admin)
  actualizar: (id, datos) => peticion(`/categorias/${id}`, { method: 'PUT', body: datos }), // PUT    (admin)
  eliminar: (id) => peticion(`/categorias/${id}`, { method: 'DELETE' }),                   // DELETE (admin)
}
