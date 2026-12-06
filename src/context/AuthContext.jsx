// =====================================================================
// context/AuthContext.jsx — QUIEN INICIO SESION (ESTADO GLOBAL)
// ---------------------------------------------------------------------
// <AuthProvider> envuelve toda la app (ver main.jsx). Guarda el usuario
// logueado y ofrece iniciarSesion() y cerrarSesion() a cualquier pantalla.
// Se usa asi en los componentes:
//     const { usuario, esAdmin, iniciarSesion, cerrarSesion } = useAuth()
// Se conecta con el backend a traves de api/auth.js
// =====================================================================
import { useCallback, useEffect, useMemo, useState } from 'react'
import { authApi } from '../api/auth'
import { onSesionExpirada, tokenStorage } from '../api/cliente'
import { AuthContext } from './auth-context'

export function AuthProvider({ children }) {
  // usuario = { id, nombre, username, rol } o null si no hay sesion
  const [usuario, setUsuario] = useState(null)

  // "cargando" es true mientras validamos un token guardado con el backend.
  // Si no hay token guardado no hay nada que validar -> false de entrada.
  const [cargando, setCargando] = useState(() => Boolean(tokenStorage.obtener()))

  // Cerrar sesion: borrar token del navegador y olvidar al usuario.
  // useCallback: guarda la misma funcion entre renders (evita repeticiones)
  const cerrarSesion = useCallback(() => {
    tokenStorage.borrar()
    setUsuario(null)
  }, [])

  // Se ejecuta UNA vez al abrir la app (o recargar la pagina)
  useEffect(() => {
    // Si el backend responde 401 en cualquier peticion -> cerrar sesion
    onSesionExpirada(cerrarSesion)

    if (!tokenStorage.obtener()) return // no hay token: queda en login

    // Hay token guardado: preguntamos al backend si sigue valido
    authApi
      .perfil()
      .then(setUsuario)                     // valido -> restauramos la sesion
      .catch(() => tokenStorage.borrar())   // vencido/invalido -> lo borramos
      .finally(() => setCargando(false))
  }, [cerrarSesion])

  // Login: lo llama pages/Login.jsx
  const iniciarSesion = useCallback(async (username, password) => {
    // POST /api/auth/login (si falla, el error llega a Login.jsx para mostrarlo)
    const { token, usuario: datos } = await authApi.login(username, password)
    tokenStorage.guardar(token) // desde ahora cliente.js lo manda en cada peticion
    setUsuario(datos)
    return datos
  }, [])

  // useMemo: solo crea un objeto nuevo cuando algo cambia
  // (asi los componentes no se vuelven a dibujar sin necesidad)
  const valor = useMemo(
    () => ({
      usuario,
      cargando,
      esAdmin: usuario?.rol === 'admin', // atajo usado en muchas pantallas
      iniciarSesion,
      cerrarSesion,
    }),
    [usuario, cargando, iniciarSesion, cerrarSesion],
  )

  // Todo lo que este dentro de <AuthProvider> puede leer "valor"
  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}
