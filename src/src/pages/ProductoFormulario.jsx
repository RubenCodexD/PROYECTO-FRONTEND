// =====================================================================
// pages/ProductoFormulario.jsx — CREAR / EDITAR PRODUCTO (solo admin)
// ---------------------------------------------------------------------
// Rutas: /productos/nuevo  (crear)  y  /productos/:id/editar  (editar)
// Backend: GET /api/productos/:id, POST /api/productos, PUT /api/productos/:id
// - Valida primero en el navegador (respuesta inmediata al usuario).
// - Si el backend igual rechaza, muestra sus errores por campo (detalles).
// - Al editar, el stock NO se puede cambiar: se usa "Entradas".
// =====================================================================
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { productosApi } from '../api/productos'
import { categoriasApi } from '../api/categorias'
import { useFetch } from '../hooks/useFetch'
import { Alerta } from '../components/Alerta'
import { Campo } from '../components/Campo'
import { Cargando } from '../components/Cargando'

const VACIO = { nombre: '', descripcion: '', precio: '', stock: '0', stock_minimo: '5', categoria_id: '' }

// Validacion del lado del cliente (el backend vuelve a validar todo)
// Devuelve { campo: 'mensaje' } con los errores encontrados
const validar = (f, esNuevo) => {
  const e = {}
  if (f.nombre.trim().length < 2) e.nombre = 'Minimo 2 caracteres'
  if (!(Number(f.precio) > 0)) e.precio = 'Debe ser mayor a 0'
  if (!Number.isInteger(Number(f.stock_minimo)) || Number(f.stock_minimo) < 0 || f.stock_minimo === '') {
    e.stock_minimo = 'Entero mayor o igual a 0'
  }
  if (esNuevo && (!Number.isInteger(Number(f.stock)) || Number(f.stock) < 0 || f.stock === '')) {
    e.stock = 'El stock no puede ser negativo'
  }
  return e
}

// Sirve para crear (/productos/nuevo) y editar (/productos/:id/editar)
export function ProductoFormulario() {
  const { id } = useParams()
  const esNuevo = !id
  const navigate = useNavigate()
  const categorias = useFetch(() => categoriasApi.listar(), [])

  const [form, setForm] = useState(VACIO)
  const [stockActual, setStockActual] = useState(null)
  const [errores, setErrores] = useState({})
  const [error, setError] = useState(null)
  const [cargando, setCargando] = useState(!esNuevo)
  const [guardando, setGuardando] = useState(false)

  // Si es edicion, cargamos el producto para llenar el formulario
  useEffect(() => {
    if (esNuevo) return
    productosApi
      .obtener(id)
      .then((p) => {
        setForm({
          nombre: p.nombre,
          descripcion: p.descripcion || '',
          precio: String(p.precio),
          stock: String(p.stock),
          stock_minimo: String(p.stock_minimo),
          categoria_id: p.categoria_id ? String(p.categoria_id) : '',
        })
        setStockActual(p.stock)
      })
      .catch(setError)
      .finally(() => setCargando(false))
  }, [id, esNuevo])

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const guardar = async (e) => {
    e.preventDefault()
    setError(null)
    const erroresFront = validar(form, esNuevo)
    setErrores(erroresFront)
    if (Object.keys(erroresFront).length) return

    // Los inputs devuelven texto: convertimos a numero lo que corresponde
    const datos = {
      nombre: form.nombre.trim(),
      descripcion: form.descripcion.trim() || null,
      precio: Number(form.precio),
      stock_minimo: Number(form.stock_minimo),
      categoria_id: form.categoria_id ? Number(form.categoria_id) : null,
    }
    if (esNuevo) datos.stock = Number(form.stock)

    setGuardando(true)
    try {
      if (esNuevo) await productosApi.crear(datos)
      else await productosApi.actualizar(id, datos)
      navigate('/productos', { state: { mensaje: `Producto "${datos.nombre}" guardado correctamente` } })
    } catch (err) {
      setError(err)
      if (err.detalles) setErrores(err.detalles) // errores por campo del backend (400)
    } finally {
      setGuardando(false)
    }
  }

  if (cargando) return <Cargando />

  return (
    <>
      <div className="encabezado">
        <h1>{esNuevo ? 'Nuevo producto' : 'Editar producto'}</h1>
        <Link to="/productos">← Volver</Link>
      </div>

      <form className="panel formulario" onSubmit={guardar} noValidate>
        <Alerta>{error}</Alerta>

        <Campo etiqueta="Nombre *" error={errores.nombre}>
          <input name="nombre" value={form.nombre} onChange={cambiar} maxLength={120} />
        </Campo>
        <Campo etiqueta="Descripcion" error={errores.descripcion}>
          <textarea name="descripcion" value={form.descripcion} onChange={cambiar} rows={2} maxLength={500} />
        </Campo>

        <div className="fila-campos">
          <Campo etiqueta="Precio (Bs) *" error={errores.precio}>
            <input name="precio" type="number" min="0.01" step="0.01" value={form.precio} onChange={cambiar} />
          </Campo>
          <Campo etiqueta="Categoria" error={errores.categoria_id}>
            <select name="categoria_id" value={form.categoria_id} onChange={cambiar}>
              <option value="">Sin categoria</option>
              {categorias.datos?.map((c) => (
                <option key={c.id} value={c.id}>{c.nombre}</option>
              ))}
            </select>
          </Campo>
        </div>

        <div className="fila-campos">
          {esNuevo ? (
            <Campo etiqueta="Stock inicial *" error={errores.stock}>
              <input name="stock" type="number" min="0" step="1" value={form.stock} onChange={cambiar} />
            </Campo>
          ) : (
            <Campo etiqueta="Stock actual" ayuda="Para aumentar el stock registre una entrada de mercaderia">
              <input value={stockActual ?? ''} disabled />
            </Campo>
          )}
          <Campo etiqueta="Stock minimo *" error={errores.stock_minimo} ayuda="Debajo de este valor se muestra la alerta">
            <input name="stock_minimo" type="number" min="0" step="1" value={form.stock_minimo} onChange={cambiar} />
          </Campo>
        </div>

        <div className="acciones">
          <button className="btn" disabled={guardando}>{guardando ? 'Guardando...' : 'Guardar'}</button>
          <Link className="btn btn-secundario" to="/productos">Cancelar</Link>
        </div>
      </form>
    </>
  )
}
