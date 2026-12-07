// pages/Entradas.jsx — ENTRADAS DE MERCADERIA (solo admin)  (ruta /entradas)
// Formulario para reponer stock + historial de entradas.
// Backend: POST /api/entradas (funcion registrar_entrada suma el stock),
//          GET /api/entradas, GET /api/productos
// Si se llega desde "Reponer" (StockBajo) la URL trae producto=ID y el
// producto ya aparece seleccionado.

import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import { entradasApi } from '../api/entradas'
import { productosApi } from '../api/productos'
import { Alerta } from '../components/Alerta'
import { Campo } from '../components/Campo'
import { Cargando } from '../components/Cargando'
import { formatoFecha, formatoMoneda } from '../utils/formato'

// Entradas de mercaderia: el admin repone stock (solo admin)
export function Entradas() {
  const [params] = useSearchParams()
  const productos = useFetch(() => productosApi.listar(), [])
  const entradas = useFetch(() => entradasApi.listar(), [])

  const vacio = { producto_id: params.get('producto') || '', cantidad: '', costo_unitario: '', proveedor: '', nota: '' }
  const [form, setForm] = useState(vacio)
  const [errores, setErrores] = useState({})
  const [error, setError] = useState(null)
  const [mensaje, setMensaje] = useState(null)
  const [guardando, setGuardando] = useState(false)

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const guardar = async (e) => {
    e.preventDefault()
    setError(null)
    setMensaje(null)

    const errs = {}
    if (!form.producto_id) errs.producto_id = 'Seleccione un producto'
    if (!Number.isInteger(Number(form.cantidad)) || Number(form.cantidad) <= 0) errs.cantidad = 'Entero mayor a 0'
    if (form.costo_unitario !== '' && !(Number(form.costo_unitario) >= 0)) errs.costo_unitario = 'Numero positivo'
    setErrores(errs)
    if (Object.keys(errs).length) return

    setGuardando(true)
    try {
      const entrada = await entradasApi.crear({
        producto_id: Number(form.producto_id),
        cantidad: Number(form.cantidad),
        costo_unitario: form.costo_unitario === '' ? null : Number(form.costo_unitario),
        proveedor: form.proveedor.trim() || null,
        nota: form.nota.trim() || null,
      })
      setMensaje(`Entrada registrada: +${entrada.cantidad} de "${entrada.producto.nombre}". Stock actual: ${entrada.producto.stock}`)
      setForm({ ...vacio, producto_id: '' })
      entradas.recargar()
      productos.recargar()
    } catch (err) {
      setError(err)
      if (err.detalles) setErrores(err.detalles)
    } finally {
      setGuardando(false)
    }
  }

  return (
    <>
      <div className="encabezado">
        <h1>Entradas de mercaderia</h1>
      </div>

      <form className="panel formulario" onSubmit={guardar} noValidate>
        <h2>Registrar entrada</h2>
        <Alerta tipo="exito" alCerrar={() => setMensaje(null)}>{mensaje}</Alerta>
        <Alerta>{error}</Alerta>

        <div className="fila-campos">
          <Campo etiqueta="Producto *" error={errores.producto_id}>
            <select name="producto_id" value={form.producto_id} onChange={cambiar}>
              <option value="">Seleccione...</option>
              {productos.datos?.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nombre} (stock: {p.stock}{p.stock_bajo ? ' ⚠' : ''})
                </option>
              ))}
            </select>
          </Campo>
          <Campo etiqueta="Cantidad *" error={errores.cantidad}>
            <input name="cantidad" type="number" min="1" step="1" value={form.cantidad} onChange={cambiar} />
          </Campo>
          <Campo etiqueta="Costo unitario (Bs)" error={errores.costo_unitario}>
            <input name="costo_unitario" type="number" min="0" step="0.01" value={form.costo_unitario} onChange={cambiar} />
          </Campo>
        </div>
        <div className="fila-campos">
          <Campo etiqueta="Proveedor" error={errores.proveedor}>
            <input name="proveedor" value={form.proveedor} onChange={cambiar} maxLength={120} />
          </Campo>
          <Campo etiqueta="Nota" error={errores.nota}>
            <input name="nota" value={form.nota} onChange={cambiar} maxLength={300} />
          </Campo>
        </div>
        <div className="acciones">
          <button className="btn" disabled={guardando}>{guardando ? 'Guardando...' : 'Registrar entrada'}</button>
        </div>
      </form>

      <section className="panel">
        <h2>Historial de entradas</h2>
        <Alerta>{entradas.error}</Alerta>
        {entradas.cargando ? (
          <Cargando />
        ) : (
          <div className="tabla-contenedor">
            <table className="tabla">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Producto</th>
                  <th className="num">Cantidad</th>
                  <th className="num">Costo unit.</th>
                  <th>Proveedor</th>
                  <th>Registrado por</th>
                </tr>
              </thead>
              <tbody>
                {entradas.datos?.map((e) => (
                  <tr key={e.id}>
                    <td>{formatoFecha(e.creado_en)}</td>
                    <td>{e.producto?.nombre}</td>
                    <td className="num">+{e.cantidad}</td>
                    <td className="num">{e.costo_unitario != null ? formatoMoneda(e.costo_unitario) : '-'}</td>
                    <td>{e.proveedor || '-'}</td>
                    <td>{e.usuario?.nombre}</td>
                  </tr>
                ))}
                {entradas.datos?.length === 0 && (
                  <tr><td colSpan={6} className="texto-suave centro">Aun no hay entradas registradas</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  )
}
