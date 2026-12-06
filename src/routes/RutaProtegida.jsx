// =====================================================================
// routes/RutaProtegida.jsx — PROTEGE PANTALLAS SEGUN SESION Y ROL
// ---------------------------------------------------------------------
// Se usa en App.jsx:
//   <RutaProtegida />                  -> exige haber iniciado sesion
//   <RutaProtegida roles={['admin']} /> -> ademas exige ser admin
//
// OJO (pregunta de defensa): esto solo mejora la experiencia. Si alguien
// se salta el frontend y llama a la API directamente, el backend igual lo
// bloquea (verificarToken y permitirRoles en el backend).
// =====================================================================
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Cargando } from '../components/Cargando'
import { SinPermiso } from '../pages/SinPermiso'

export function RutaProtegida({ roles, children }) {
  const { usuario, cargando } = useAuth()
  const location = useLocation() // URL actual

  // Mientras se valida el token guardado, no decidimos nada aun
  if (cargando) return <Cargando texto="Verificando sesion..." />

  // Sin sesion -> al login. Guardamos a donde queria ir (state.desde)
  // para regresarlo ahi despues de iniciar sesion.
  if (!usuario) {
    return <Navigate to="/login" replace state={{ desde: location.pathname }} />
  }

  // Con sesion pero sin el rol necesario -> mensaje "Sin permiso"
  if (roles && !roles.includes(usuario.rol)) {
    return <SinPermiso />
  }

  // Todo bien: <Outlet /> dibuja la ruta hija que corresponda
  return children ?? <Outlet />
}
