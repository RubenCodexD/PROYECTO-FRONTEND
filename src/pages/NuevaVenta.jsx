// pages/NuevaVenta.jsx — REGISTRAR UNA VENTA CON VARIOS PRODUCTOS  (ruta /ventas/nueva)

// Historia minima: "registrar una venta con varios productos".
// Backend: GET /api/productos (para elegir) y POST /api/ventas (registrar)
// Funciona como un carrito:
//   1. Se elige producto + cantidad y se agrega al carrito.
//   2. El frontend no deja pasar del stock (ayuda al usuario).
//   3. "Registrar venta" manda solo [{ producto_id, cantidad }] al backend.
//   4. El backend (funcion registrar_venta) es quien GARANTIZA la regla:
//      si otro vendedor vendio antes y ya no alcanza, responde 409 y no
//      guarda nada; aqui mostramos el mensaje y recargamos el stock real.

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import { productosApi } from '../api/productos'
import { ventasApi } from '../api/ventas'
import { Alerta } from '../components/Alerta'
import { Cargando } from '../components/Cargando'
import { formatoMoneda } from '../utils/formato'

// Registrar una venta con varios productos (carrito)
export function NuevaVenta() {
  const navigate = useNavigate()
  const productos = useFetch(() => productosApi.listar(), [])

  // Estado del carrito: lista de { producto, cantidad }
  const [carrito, setCarrito] = useState([])
  const [productoId, setProductoId] = useState('')
  const [cantidad, setCantidad] = useState('1')
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)

  const lista = productos.datos || []
  // Cuantas unidades de ese producto ya estan en el carrito
  const enCarrito = (id) => carrito.find((i) => i.producto.id === id)?.cantidad || 0

  // Boton "Agregar": valida y suma el producto al carrito
  const agregar = (e) => {
    e.preventDefault() // evita que el formulario recargue la pagina
    setError(null)
    const producto = lista.find((p) => p.id === Number(productoId))
    const cant = Number(cantidad)

    if (!producto) return setError('Seleccione un producto')
    if (!Number.isInteger(cant) || cant <= 0) return setError('La cantidad debe ser un entero mayor a 0')
    if (enCarrito(producto.id) + cant > producto.stock) {
      return setError(`Solo hay ${producto.stock} unidades de "${producto.nombre}"`)
    }

    // Si ya estaba en el carrito sumamos la cantidad; si no, lo agregamos
    setCarrito((actual) =>
      enCarrito(producto.id)
        ? actual.map((i) => (i.producto.id === producto.id ? { ...i, cantidad: i.cantidad + cant } : i))
        : [...actual, { producto, cantidad: cant }],
    )
    setProductoId('')
    setCantidad('1')
  }

  const cambiarCantidad = (id, valor) => {
    const cant = Math.max(1, Math.floor(Number(valor) || 1))
    setCarrito((actual) => actual.map((i) => (i.producto.id === id ? { ...i, cantidad: cant } : i)))
  }

  const quitar = (id) => setCarrito((actual) => actual.filter((i) => i.producto.id !== id))

  // Se usa siempre el stock/precio mas reciente de la lista (se recarga tras un error)
  const items = carrito.map((i) => ({ ...i, producto: lista.find((p) => p.id === i.producto.id) ?? i.producto }))
  const total = items.reduce((suma, i) => suma + i.cantidad * Number(i.producto.precio), 0)
  // Productos cuya cantidad supera el stock (deshabilitan el boton Registrar)
  const excedidos = items.filter((i) => i.cantidad > i.producto.stock)

  // Boton "Registrar venta": POST /api/ventas
  const registrar = async () => {
    setError(null)
    setEnviando(true)
    try {
      const venta = await ventasApi.crear(
        carrito.map((i) => ({ producto_id: i.producto.id, cantidad: i.cantidad })),
      )
      // Exito: vamos al recibo con un mensaje verde
      navigate(`/ventas/${venta.id}`, { state: { mensaje: 'Venta registrada correctamente' } })
    } catch (err) {
      // Ej. 409: otro vendedor vendio antes y ya no alcanza el stock.
      // No se guardo nada: recargamos el stock real.
      setError(err)
      productos.recargar()
    } finally {
      setEnviando(false)
    }
  }

  if (productos.cargando && !productos.datos) return <Cargando />

  return (
    <>
      <div className="encabezado">
        <h1>Nueva venta</h1>
      </div>

      <Alerta alCerrar={() => setError(null)}>{error}</Alerta>
      <Alerta>{productos.error}</Alerta>

      <form className="panel filtros" onSubmit={agregar}>
        <select value={productoId} onChange={(e) => setProductoId(e.target.value)} className="crece">
          <option value="">Seleccione un producto...</option>
          {lista.map((p) => (
            <option key={p.id} value={p.id} disabled={p.stock - enCarrito(p.id) <= 0}>
              {p.nombre} — {formatoMoneda(p.precio)} (stock: {p.stock - enCarrito(p.id)})
            </option>
          ))}
        </select>
        <input
          type="number"
          min="1"
          step="1"
          value={cantidad}
          onChange={(e) => setCantidad(e.target.value)}
          className="input-cantidad"
          aria-label="Cantidad"
        />
        <button className="btn">Agregar</button>
      </form>

      <section className="panel">
        <h2>Detalle</h2>
        {carrito.length === 0 ? (
          <p className="texto-suave">Agregue productos a la venta.</p>
        ) : (
          <table className="tabla">
            <thead>
              <tr>
                <th>Producto</th>
                <th className="num">Precio</th>
                <th className="num">Cantidad</th>
                <th className="num">Subtotal</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {items.map(({ producto, cantidad: cant }) => (
                <tr key={producto.id} className={cant > producto.stock ? 'fila-alerta' : ''}>
                  <td>
                    {producto.nombre}
                    {cant > producto.stock && (
                      <div className="campo-error">Stock disponible: {producto.stock}</div>
                    )}
                  </td>
                  <td className="num">{formatoMoneda(producto.precio)}</td>
                  <td className="num">
                    <input
                      type="number"
                      min="1"
                      max={producto.stock}
                      value={cant}
                      onChange={(e) => cambiarCantidad(producto.id, e.target.value)}
                      className="input-cantidad"
                      aria-label={`Cantidad de ${producto.nombre}`}
                    />
                  </td>
                  <td className="num">{formatoMoneda(cant * Number(producto.precio))}</td>
                  <td>
                    <button type="button" className="btn btn-chico btn-peligro" onClick={() => quitar(producto.id)}>
                      Quitar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3} className="num"><strong>Total</strong></td>
                <td className="num total">{formatoMoneda(total)}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        )}

        <div className="acciones">
          <button
            type="button"
            className="btn"
            onClick={registrar}
            disabled={carrito.length === 0 || excedidos.length > 0 || enviando}
          >
            {enviando ? 'Registrando...' : 'Registrar venta'}
          </button>
          {carrito.length > 0 && (
            <button type="button" className="btn btn-secundario" onClick={() => setCarrito([])}>
              Vaciar
            </button>
          )}
        </div>
      </section>
    </>
  )
}
