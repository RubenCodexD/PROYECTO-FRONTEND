// pages/Ventas.jsx — HISTORIAL DE VENTAS   (ruta /ventas)

//"ver el historial de ventas".
// Backend: GET /api/ventas?desde=...&hasta=...
// El vendedor solo recibe SUS ventas (lo filtra el backend, no el frontend).

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useFetch } from '../hooks/useFetch'
import { ventasApi } from '../api/ventas'
import { Alerta } from '../components/Alerta'
import { Cargando } from '../components/Cargando'
import { formatoFecha, formatoMoneda } from '../utils/formato'

// Convierte "2026-12-05" a ISO usando la hora local
const aISO = (fecha, finDelDia) => {
  if (!fecha) return undefined
  const d = new Date(`${fecha}T00:00:00`)
  if (finDelDia) d.setHours(23, 59, 59, 999)
  return d.toISOString()
}

export function Ventas() {
  const { esAdmin } = useAuth()
  const [desde, setDesde] = useState('')
  const [hasta, setHasta] = useState('')

  const { datos, cargando, error } = useFetch(
    () => ventasApi.listar({ desde: aISO(desde), hasta: aISO(hasta, true) }),
    [desde, hasta],
  )

  const total = (datos || []).reduce((suma, v) => suma + Number(v.total), 0)

  return (
    <>
      <div className="encabezado">
        <div>
          <h1>{esAdmin ? 'Historial de ventas' : 'Mis ventas'}</h1>
          {!esAdmin && <p className="texto-suave">Solo se muestran las ventas que registraste</p>}
        </div>
        <Link className="btn" to="/ventas/nueva">+ Nueva venta</Link>
      </div>

      <div className="filtros">
        <label className="campo-linea">
          Desde <input type="date" value={desde} onChange={(e) => setDesde(e.target.value)} />
        </label>
        <label className="campo-linea">
          Hasta <input type="date" value={hasta} onChange={(e) => setHasta(e.target.value)} />
        </label>
        {(desde || hasta) && (
          <button type="button" className="btn btn-secundario btn-chico" onClick={() => { setDesde(''); setHasta('') }}>
            Limpiar
          </button>
        )}
      </div>

      <Alerta>{error}</Alerta>

      {cargando ? (
        <Cargando />
      ) : (
        <div className="tabla-contenedor">
          <table className="tabla">
            <thead>
              <tr>
                <th>N°</th>
                <th>Fecha</th>
                {esAdmin && <th>Vendedor</th>}
                <th className="num">Productos</th>
                <th className="num">Total</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {datos?.map((v) => (
                <tr key={v.id}>
                  <td>#{v.id}</td>
                  <td>{formatoFecha(v.creado_en)}</td>
                  {esAdmin && <td>{v.usuario?.nombre}</td>}
                  <td className="num">{v.cantidad_productos}</td>
                  <td className="num">{formatoMoneda(v.total)}</td>
                  <td><Link to={`/ventas/${v.id}`}>Ver detalle</Link></td>
                </tr>
              ))}
              {datos?.length === 0 && (
                <tr><td colSpan={6} className="texto-suave centro">No hay ventas en este periodo</td></tr>
              )}
            </tbody>
            {datos?.length > 0 && (
              <tfoot>
                <tr>
                  <td colSpan={esAdmin ? 4 : 3} className="num"><strong>{datos.length} ventas — Total</strong></td>
                  <td className="num total">{formatoMoneda(total)}</td>
                  <td />
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      )}
    </>
  )
}
