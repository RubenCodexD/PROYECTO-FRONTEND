// pages/VentaDetalle.jsx — DETALLE / RECIBO DE UNA VENTA   (ruta /ventas/:id)

// Backend: GET /api/ventas/:id
// Si un vendedor cambia el id en la URL por una venta ajena, el backend
// responde 403 y aqui se muestra el mensaje de error.

import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import { ventasApi } from '../api/ventas'
import { Alerta } from '../components/Alerta'
import { Cargando } from '../components/Cargando'
import { formatoFecha, formatoMoneda } from '../utils/formato'

export function VentaDetalle() {
  const { id } = useParams()
  const location = useLocation()
  const [mensaje, setMensaje] = useState(location.state?.mensaje || null)
  const { datos: venta, cargando, error } = useFetch(() => ventasApi.obtener(id), [id])

  if (cargando) return <Cargando />

  return (
    <>
      <div className="encabezado no-imprimir">
        <h1>Venta #{id}</h1>
        <div className="acciones">
          <Link to="/ventas">← Historial</Link>
          {venta && <button type="button" className="btn btn-secundario" onClick={() => window.print()}>Imprimir</button>}
          <Link className="btn" to="/ventas/nueva">+ Nueva venta</Link>
        </div>
      </div>

      <Alerta tipo="exito" alCerrar={() => setMensaje(null)}>{mensaje}</Alerta>
      {/* 403 si un vendedor intenta ver la venta de otro, 404 si no existe */}
      <Alerta>{error}</Alerta>

      {venta && (
        <section className="panel recibo">
          <div className="recibo-cabecera">
            <div><span className="texto-suave">Fecha</span><strong>{formatoFecha(venta.creado_en)}</strong></div>
            <div><span className="texto-suave">Vendedor</span><strong>{venta.usuario?.nombre}</strong></div>
            <div><span className="texto-suave">N° de venta</span><strong>#{venta.id}</strong></div>
          </div>
          <table className="tabla">
            <thead>
              <tr>
                <th>Producto</th>
                <th className="num">Cantidad</th>
                <th className="num">Precio unit.</th>
                <th className="num">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {venta.detalles.map((d) => (
                <tr key={d.id}>
                  <td>{d.producto?.nombre}</td>
                  <td className="num">{d.cantidad}</td>
                  <td className="num">{formatoMoneda(d.precio_unitario)}</td>
                  <td className="num">{formatoMoneda(d.subtotal)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3} className="num"><strong>Total</strong></td>
                <td className="num total">{formatoMoneda(venta.total)}</td>
              </tr>
            </tfoot>
          </table>
        </section>
      )}
    </>
  )
}
