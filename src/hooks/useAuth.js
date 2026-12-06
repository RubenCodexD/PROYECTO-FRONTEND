// =====================================================================
// hooks/useAuth.js — HOOK PARA LEER LA SESION DESDE CUALQUIER COMPONENTE
// Uso: const { usuario, esAdmin, cerrarSesion } = useAuth()
// =====================================================================
import { useContext } from 'react'
import { AuthContext } from '../context/auth-context'

export const useAuth = () => {
  const contexto = useContext(AuthContext)
  // Si alguien lo usa fuera de <AuthProvider>, avisamos con un error claro
  if (!contexto) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return contexto
}
