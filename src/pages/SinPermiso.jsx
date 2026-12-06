// =====================================================================
// pages/SinPermiso.jsx — SE MUESTRA SI UN VENDEDOR ENTRA A UNA RUTA DE ADMIN
// (lo usa routes/RutaProtegida.jsx)
// =====================================================================
import { Link } from 'react-router-dom'

export function SinPermiso() {
  return (
    <div className="vacio">
      <h2>Sin permiso</h2>
      <p>Esta seccion es solo para el administrador.</p>
      <Link className="btn" to="/">Volver al inicio</Link>
    </div>
  )
}
