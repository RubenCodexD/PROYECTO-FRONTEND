// =====================================================================
// api/usuarios.js — LLAMADAS DE GESTION DE USUARIOS (solo admin)
// Backend: routes/usuarios.routes.js -> controllers/usuarios.controller.js
// Lo usa: pages/Usuarios
// =====================================================================
import { peticion } from './cliente'

export const usuariosApi = {
  listar: () => peticion('/usuarios'),                                        // GET
  crear: (datos) => peticion('/usuarios', { method: 'POST', body: datos }),    // POST  crear vendedor/admin
  // PATCH: cambia solo lo enviado, ej. { activo: false } o { rol: 'admin' }
  actualizar: (id, cambios) => peticion(`/usuarios/${id}`, { method: 'PATCH', body: cambios }),
}
