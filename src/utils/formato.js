// =====================================================================
// utils/formato.js — FORMATO DE DINERO Y FECHAS PARA MOSTRAR EN PANTALLA
// =====================================================================

// Intl = API del navegador para formatos por pais. 'es-BO' = espanol Bolivia,
// moneda BOB -> "Bs 12,50"
const moneda = new Intl.NumberFormat('es-BO', { style: 'currency', currency: 'BOB' })
const fechaHora = new Intl.DateTimeFormat('es-BO', { dateStyle: 'short', timeStyle: 'short' })

// La BD devuelve los NUMERIC como texto ("12.50"), por eso Number(valor)
export const formatoMoneda = (valor) => moneda.format(Number(valor) || 0)

// "2026-12-05T14:30:00Z" -> "5/12/26, 10:30" (en la hora local del navegador)
export const formatoFecha = (iso) => (iso ? fechaHora.format(new Date(iso)) : '-')

// Inicio del dia de HOY en la hora local (para "ventas de hoy" en Inicio.jsx).
// Se manda al backend en formato ISO (UTC), ej. 2026-12-05T04:00:00.000Z
export const inicioDeHoy = () => {
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0) // 00:00:00.000
  return hoy.toISOString()
}
