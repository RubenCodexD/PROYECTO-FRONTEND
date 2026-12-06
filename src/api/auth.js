// =====================================================================
// api/auth.js — LLAMADAS DE AUTENTICACION
// Backend: routes/auth.routes.js -> controllers/auth.controller.js
// Lo usa: context/AuthContext.jsx
// =====================================================================
import { peticion } from './cliente'

export const authApi = {
  // POST /api/auth/login -> devuelve { token, usuario }
  login: (username, password) => peticion('/auth/login', { method: 'POST', body: { username, password } }),
  // GET /api/auth/perfil -> datos del usuario del token guardado
  perfil: () => peticion('/auth/perfil'),
}
