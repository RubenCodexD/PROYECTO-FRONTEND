// =====================================================================
// components/Cargando.jsx — INDICADOR "CARGANDO..."
// Se muestra mientras se espera la respuesta del backend.
// Uso: <Cargando /> o <Cargando texto="Verificando sesion..." />
// =====================================================================
export function Cargando({ texto = 'Cargando...' }) {
  return (
    <div className="cargando" role="status">
      <span className="spinner" aria-hidden="true" />
      {texto}
    </div>
  )
}
