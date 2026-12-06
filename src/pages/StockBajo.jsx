
// pages/StockBajo.jsx — PRODUCTOS BAJO EL STOCK MINIMO   (ruta /stock-bajo)} 

// Historia minima: "ver productos con stock bajo" (alerta de la regla de negocio).
// Backend: GET /api/productos/stock-bajo
// El admin tiene el boton "Reponer" que lleva a Entradas con el producto elegido.

import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useFetch } from '../hooks/useFetch'
import { productosApi } from '../api/productos'
import { Alerta } from '../components/Alerta'
import { Cargando } from '../components/Cargando'
import { EstadoStock } from '../components/EstadoStock'

export function StockBajo() {
  const { esAdmin } = useAuth()
  const { datos, cargando, error } = useFetch(() => productosApi.stockBajo(), [])

  return (
    <>
      <div className="encabezado">
        <div>
          <h1>Productos con stock bajo</h1>
          <p className="texto-suave">Productos cuyo stock es igual o menor al stock minimo</p>
        </div>
      </div>

      <Alerta>{error}</Alerta>

      {cargando ? (
        <Cargando />
      ) : datos?.length === 0 ? (
        <div className="vacio"><p>¡Todo bien! Ningun producto esta bajo el minimo.</p></div>
      ) : (
        <div className="tabla-contenedor">
          <table className="tabla">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Categoria</th>
                <th className="num">Stock</th>
                <th className="num">Minimo</th>
                <th className="num">Faltan</th>
                <th>Estado</th>
                {esAdmin && <th />}
              </tr>
            </thead>
            <tbody>
              {datos?.map((p) => (
                <tr key={p.id} className="fila-alerta">
                  <td><strong>{p.nombre}</strong></td>
                  <td>{p.categoria?.nombre || '-'}</td>
                  <td className="num">{p.stock}</td>
                  <td className="num">{p.stock_minimo}</td>
                  <td className="num">{p.faltante}</td>
                  <td><EstadoStock stock={p.stock} minimo={p.stock_minimo} /></td>
                  {esAdmin && (
                    <td>
                      <Link className="btn btn-chico" to={`/entradas?producto=${p.id}`}>Reponer</Link>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
