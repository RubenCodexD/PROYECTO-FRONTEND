// =====================================================================
// components/Campo.jsx — CAMPO DE FORMULARIO REUTILIZABLE
// ---------------------------------------------------------------------
// Dibuja la etiqueta, el input (children) y debajo el error en rojo o un
// texto de ayuda. Lo usan Login, ProductoFormulario, Entradas, Usuarios...
// Uso: <Campo etiqueta="Precio" error={errores.precio}><input .../></Campo>
// =====================================================================
// Campo de formulario con etiqueta y mensaje de error
export function Campo({ etiqueta, error, children, ayuda }) {
  return (
    <label className={`campo ${error ? 'campo-invalido' : ''}`}>
      <span className="campo-etiqueta">{etiqueta}</span>
      {children}
      {error ? <small className="campo-error">{error}</small> : ayuda && <small className="campo-ayuda">{ayuda}</small>}
    </label>
  )
}
