// components/EstadoStock.jsx — ETIQUETA DE COLOR SEGUN EL STOCK
// Muestra la ALERTA de stock bajo de la regla de negocio:
//   stock = 0               -> rojo  "Agotado"
//   stock <= stock_minimo   -> ambar "Stock bajo"
//   en otro caso            -> verde "OK"

export function EstadoStock({ stock, minimo }) {
  if (stock === 0) return <span className="badge badge-rojo">Agotado</span>
  if (stock <= minimo) return <span className="badge badge-ambar">Stock bajo</span>
  return <span className="badge badge-verde">OK</span>
}
