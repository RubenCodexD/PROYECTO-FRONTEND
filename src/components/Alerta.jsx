// =====================================================================
// components/Alerta.jsx — MENSAJES DE ERROR / EXITO EN PANTALLA
// ---------------------------------------------------------------------
// Parte del "manejo de errores en la interfaz". Recibe un texto o un
// ApiError (de api/cliente.js) y muestra su mensaje, que es el que envio
// el backend (ej. "Stock insuficiente para ...").
// Uso: <Alerta>{error}</Alerta>   <Alerta tipo="exito">Guardado</Alerta>
// Si children esta vacio (null) no muestra nada.
// =====================================================================
// Mensaje de exito / error / aviso. Acepta un texto o un ApiError.
export function Alerta({ tipo = 'error', children, alCerrar }) {
  if (!children) return null
  const mensaje = children instanceof Error ? children.message : children

  return (
    <div className={`alerta alerta-${tipo}`} role={tipo === 'error' ? 'alert' : 'status'}>
      <span>{mensaje}</span>
      {alCerrar && (
        <button type="button" className="alerta-cerrar" onClick={alCerrar} aria-label="Cerrar">
          ×
        </button>
      )}
    </div>
  )
}
