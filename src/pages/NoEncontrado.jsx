// pages/NoEncontrado.jsx — PAGINA 404 (URL que no existe)
// (ruta path="*" en App.jsx)

import { Link } from 'react-router-dom'

export function NoEncontrado() {
  return (
    <div className="vacio">
      <h2>Pagina no encontrada</h2>
      <p>La direccion que buscas no existe.</p>
      <Link className="btn" to="/">Volver al inicio</Link>
    </div>
  )
}
