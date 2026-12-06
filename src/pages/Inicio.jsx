// pages/Inicio.jsx — PANEL DE INICIO   (ruta /)

// Tarjetas con el resumen del dia + tabla de alertas de stock bajo.
// Backend: GET /api/reportes/resumen y GET /api/productos/stock-bajo
// El admin ve datos de todos; el vendedor, de sus propias ventas.

import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useFetch } from '../hooks/useFetch'
import { reportesApi } from '../api/reportes'
import { productosApi } from '../api/productos'
import { Alerta } from '../components/Alerta'
import { Cargando } from '../components/Cargando'
import { EstadoStock } from '../components/EstadoStock'
import { formatoMoneda, inicioDeHoy } from '../utils/formato'

export function Inicio() {
  const { usuario, esAdmin } = useAuth()
  const desde = useMemo(() => inicioDeHoy(), [])
  const resumen = useFetch(() => reportesApi.resumen(desde), [desde])
  const bajos = useFetch(() => productosApi.stockBajo(), [])

  if (resumen.cargando) return <Cargando />

  const r = resumen.datos

  return (
    <>
      <div className="encabezado">
        <div>
          <h1>Hola, {usuario.nombre}</h1>
          <p className="texto-suave">Resumen de hoy</p>
        </div>
        <div className="acciones">
          <Link className="btn" to="/ventas/nueva">+ Nueva venta</Link>
          {esAdmin && <Link className="btn btn-secundario" to="/entradas">Registrar entrada</Link>}
        </div>
      </div>

      <Alerta>{resumen.error}</Alerta>

      {r && (
        <div className="tarjetas">
          <div className="tarjeta">
            <span>{esAdmin ? 'Ventas de hoy' : 'Mis ventas de hoy'}</span>
            <strong>{r.ventas_periodo}</strong>
          </div>
          <div className="tarjeta">
            <span>{esAdmin ? 'Monto vendido hoy' : 'Mi monto vendido hoy'}</span>
            <strong>{formatoMoneda(r.monto_periodo)}</strong>
          </div>
          <div className="tarjeta">
            <span>Productos registrados</span>
            <strong>{r.total_productos}</strong>
          </div>
          <Link to="/stock-bajo" className={`tarjeta ${r.productos_stock_bajo ? 'tarjeta-alerta' : ''}`}>
            <span>Con stock bajo</span>
            <strong>{r.productos_stock_bajo}</strong>
            {r.productos_agotados > 0 && <small>{r.productos_agotados} agotados</small>}
          </Link>
          {esAdmin && (
            <div className="tarjeta">
              <span>Valor del inventario</span>
              <strong>{formatoMoneda(r.valor_inventario)}</strong>
            </div>
          )}
        </div>
      )}

      <section className="panel">
        <div className="panel-titulo">
          <h2>Alertas de stock</h2>
          <Link to="/stock-bajo">Ver todas</Link>
        </div>
        <Alerta>{bajos.error}</Alerta>
        {bajos.datos?.length === 0 && <p className="texto-suave">Todo el inventario esta sobre el minimo.</p>}
        {bajos.datos?.length > 0 && (
          <table className="tabla">
            <thead>
              <tr><th>Producto</th><th>Stock</th><th>Minimo</th><th>Estado</th></tr>
            </thead>
            <tbody>
              {bajos.datos.slice(0, 5).map((p) => (
                <tr key={p.id}>
                  <td>{p.nombre}</td>
                  <td>{p.stock}</td>
                  <td>{p.stock_minimo}</td>
                  <td><EstadoStock stock={p.stock} minimo={p.stock_minimo} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  )
}
