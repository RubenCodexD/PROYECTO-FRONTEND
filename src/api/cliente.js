// =====================================================================
// api/cliente.js — CLIENTE HTTP: AQUI EL FRONTEND SE CONECTA CON EL BACKEND
// ---------------------------------------------------------------------
// TODAS las llamadas a la API pasan por la funcion peticion(). Asi, en un
// solo lugar:
//   - se arma la URL del backend (VITE_API_URL del archivo .env)
//   - se agrega el token JWT en el header Authorization
//   - se convierten los errores en mensajes que la interfaz puede mostrar
// El frontend NUNCA habla con Supabase: solo con el backend.
// Lo usan: los demas archivos de src/api/ (auth.js, productos.js, ...)
// =====================================================================

// Direccion del backend. En local: http://localhost:3000/api (.env)
// En GitHub Pages se define como variable del repositorio.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

// Nombre con el que se guarda el token en el navegador
const CLAVE_TOKEN = 'inventario_token'

// localStorage = almacenamiento del navegador que NO se borra al recargar.
// Ahi guardamos el token para no pedir login en cada recarga.
export const tokenStorage = {
  obtener: () => localStorage.getItem(CLAVE_TOKEN),
  guardar: (token) => localStorage.setItem(CLAVE_TOKEN, token),
  borrar: () => localStorage.removeItem(CLAVE_TOKEN),
}

// Error con el codigo HTTP y los "detalles" por campo que manda el backend
// (formato del backend: { error: 'mensaje', detalles: { campo: 'mensaje' } })
export class ApiError extends Error {
  constructor(status, message, detalles) {
    super(message)
    this.name = 'ApiError'
    this.status = status     // 400, 401, 403, 404, 409, 500 ... (0 = sin conexion)
    this.detalles = detalles // errores por campo del formulario
  }
}

// AuthContext registra aqui que hacer cuando el token vence (cerrar sesion)
let alExpirarSesion = null
export const onSesionExpirada = (funcion) => {
  alExpirarSesion = funcion
}

/**
 * Hace una peticion a la API.
 * Ejemplo: peticion('/productos', { method: 'POST', body: { nombre: 'Coca' } })
 * @param {string} ruta   ruta despues de /api (ej. '/productos/5')
 * @param {object} opciones method (GET por defecto), body (objeto) y params (query string)
 * @returns los datos JSON de la respuesta
 */
export async function peticion(ruta, { method = 'GET', body, params } = {}) {
  // 1. Armar la URL: http://localhost:3000/api + /productos + ?buscar=coca
  const url = new URL(API_URL + ruta)
  Object.entries(params || {}).forEach(([clave, valor]) => {
    // Solo agregamos los filtros que tienen valor
    if (valor !== undefined && valor !== null && valor !== '') {
      url.searchParams.set(clave, valor)
    }
  })

  // 2. Headers: tipo de contenido y token (si hay sesion)
  const token = tokenStorage.obtener()
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}` // lo lee verificarToken del backend

  // 3. Enviar la peticion con fetch (igual que getGifs del laboratorio)
  let respuesta
  try {
    respuesta = await fetch(url, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined, // objeto -> texto JSON
    })
  } catch {
    // fetch solo falla aqui si NO hubo respuesta (backend apagado, sin internet)
    throw new ApiError(0, 'No se pudo conectar con el servidor. Verifique que el backend este encendido.')
  }

  // 4. 204 No Content (ej. al eliminar): no hay cuerpo que leer
  if (respuesta.status === 204) return null

  // 5. Leer el JSON (si no es JSON valido, datos = null)
  const datos = await respuesta.json().catch(() => null)

  // 6. respuesta.ok es true para 200-299. Si no, es un error del backend.
  if (!respuesta.ok) {
    // 401 con token = el token vencio o es invalido -> cerrar sesion
    if (respuesta.status === 401 && token) alExpirarSesion?.()
    throw new ApiError(respuesta.status, datos?.error || `Error ${respuesta.status}`, datos?.detalles)
  }

  return datos
}
