// hooks/useFetch.js — HOOK PERSONALIZADO PARA CARGAR DATOS DE LA API

// Uso:
//   const { datos, cargando, error, recargar } = useFetch(() => productosApi.listar(), [])
//   - datos:    lo que respondio la API (null mientras carga)
//   - cargando: true mientras espera la respuesta (para mostrar "Cargando...")
//   - error:    ApiError si fallo (para mostrar el mensaje)
//   - recargar: funcion para volver a pedir los datos (ej. despues de eliminar)
// El segundo parametro son las dependencias: si cambian, se vuelve a pedir
// (ej. [desde, hasta] en Ventas.jsx al cambiar las fechas).

import { useCallback, useEffect, useState } from 'react'

export function useFetch(funcion, dependencias = []) {
  const [datos, setDatos] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [version, setVersion] = useState(0) // al cambiar, fuerza recargar

  useEffect(() => {
    // Si el usuario cambia de pantalla antes de que llegue la respuesta,
    // "activo" pasa a false y no actualizamos un componente que ya no existe
    let activo = true

    // Al cambiar los filtros se vuelve a mostrar "cargando"
    setCargando(true)
    setError(null)

    funcion()
      .then((respuesta) => activo && setDatos(respuesta))
      .catch((err) => activo && setError(err))
      .finally(() => activo && setCargando(false))

    // Funcion de limpieza: React la ejecuta al desmontar o antes de repetir
    return () => {
      activo = false
    }
  }, [...dependencias, version])

  const recargar = useCallback(() => setVersion((v) => v + 1), [])

  return { datos, setDatos, cargando, error, recargar }
}
