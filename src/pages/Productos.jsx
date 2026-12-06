// pages/Productos.jsx — LISTA DE PRODUCTOS   (ruta /productos)

// Historia: "registrar productos" (lista + botones del CRUD).
// Backend: GET /api/productos, GET /api/categorias, DELETE /api/productos/:id
// - Vendedor: solo ve la lista.  Admin: ademas Nuevo / Editar / Eliminar.
// - Filtros (nombre, categoria, solo stock bajo) se aplican en el navegador
//   sobre la lista ya cargada (son pocos productos, es instantaneo).

import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useFetch } from '../hooks/useFetch'
import { productosApi } from '../api/productos'
import { categoriasApi } from '../api/categorias'
import { Alerta } from '../components/Alerta'
import { Cargando } from '../components/Cargando'
import { EstadoStock } from '../components/EstadoStock'
import { formatoMoneda } from '../utils/formato'

export function Productos() {
  const { esAdmin } = useAuth()
  const location = useLocation()
  const productos = useFetch(() => productosApi.listar(), [])
  const categorias = useFetch(() => categoriasApi.listar(), [])

  const [buscar, setBuscar] = useState('')
  const [categoriaId, setCategoriaId] = useState('')
  const [soloBajos, setSoloBajos] = useState(false)
  const [mensaje, setMensaje] = useState(location.state?.mensaje || null)
  const [error, setError] = useState(null)

  // Eliminar (solo admin). Si el producto tiene ventas, el backend responde
  // 409 y se muestra el mensaje en <Alerta>.
  const eliminar = async (producto) => {
    if (!window.confirm(`¿Eliminar "${producto.nombre}"? Esta accion no se puede deshacer.`)) return
    setError(null)
    try {
      await productosApi.eliminar(producto.id)
      setMensaje(`Producto "${producto.nombre}" eliminado`)
      productos.recargar()
    } catch (err) {
      setError(err)
    }
  }

  // Filtros aplicados sobre la lista ya cargada
  const texto = buscar.trim().toLowerCase()
  const lista = (productos.datos || []).filter(
    (p) =>
      (!texto || p.nombre.toLowerCase().includes(texto)) &&
      (!categoriaId || String(p.categoria_id) === categoriaId) &&
      (!soloBajos || p.stock_bajo),
  )

  return (
    <>
      <div className="encabezado">
        <h1>Productos</h1>
        {esAdmin && <Link className="btn" to="/productos/nuevo">+ Nuevo producto</Link>}
      </div>

      <Alerta tipo="exito" alCerrar={() => setMensaje(null)}>{mensaje}</Alerta>
      <Alerta alCerrar={() => setError(null)}>{error}</Alerta>
      <Alerta>{productos.error}</Alerta>

      <div className="filtros">
        <input
          type="search"
          placeholder="Buscar por nombre..."
          value={buscar}
          onChange={(e) => setBuscar(e.target.value)}
        />
        <select value={categoriaId} onChange={(e) => setCategoriaId(e.target.value)}>
          <option value="">Todas las categorias</option>
          {categorias.datos?.map((c) => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>
        <label className="check">
          <input type="checkbox" checked={soloBajos} onChange={(e) => setSoloBajos(e.target.checked)} />
          Solo stock bajo
        </label>
      </div>

      {productos.cargando ? (
        <Cargando />
      ) : (
        <div className="tabla-contenedor">
          <table className="tabla">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Categoria</th>
                <th className="num">Precio</th>
                <th className="num">Stock</th>
                <th className="num">Minimo</th>
                <th>Estado</th>
                {esAdmin && <th>Acciones</th>}
              </tr>
            </thead>
            <tbody>
              {lista.map((p) => (
                <tr key={p.id} className={p.stock_bajo ? 'fila-alerta' : ''}>
                  <td>
                    <strong>{p.nombre}</strong>
                    {p.descripcion && <div className="texto-suave texto-pequeno">{p.descripcion}</div>}
                  </td>
                  <td>{p.categoria?.nombre || <span className="texto-suave">Sin categoria</span>}</td>
                  <td className="num">{formatoMoneda(p.precio)}</td>
                  <td className="num">{p.stock}</td>
                  <td className="num">{p.stock_minimo}</td>
                  <td><EstadoStock stock={p.stock} minimo={p.stock_minimo} /></td>
                  {esAdmin && (
                    <td className="acciones-tabla">
                      <Link className="btn btn-chico btn-secundario" to={`/productos/${p.id}/editar`}>Editar</Link>
                      <button type="button" className="btn btn-chico btn-peligro" onClick={() => eliminar(p)}>
                        Eliminar
                      </button>
                    </td>
                  )}
                </tr>
              ))}
              {lista.length === 0 && (
                <tr>
                  <td colSpan={esAdmin ? 7 : 6} className="texto-suave centro">No hay productos que coincidan</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
