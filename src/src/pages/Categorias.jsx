// =====================================================================
// pages/Categorias.jsx — CRUD DE CATEGORIAS (solo admin)  (ruta /categorias)
// ---------------------------------------------------------------------
// El mismo formulario sirve para crear y para editar (editandoId).
// Backend: GET/POST/PUT/DELETE /api/categorias
// =====================================================================
import { useState } from 'react'
import { useFetch } from '../hooks/useFetch'
import { categoriasApi } from '../api/categorias'
import { Alerta } from '../components/Alerta'
import { Campo } from '../components/Campo'
import { Cargando } from '../components/Cargando'

const VACIO = { nombre: '', descripcion: '' }

export function Categorias() {
  const { datos, cargando, error: errorCarga, recargar } = useFetch(() => categoriasApi.listar(), [])
  const [form, setForm] = useState(VACIO)
  const [editandoId, setEditandoId] = useState(null)
  const [error, setError] = useState(null)
  const [mensaje, setMensaje] = useState(null)

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const limpiar = () => {
    setForm(VACIO)
    setEditandoId(null)
  }

  const guardar = async (e) => {
    e.preventDefault()
    setError(null)
    if (form.nombre.trim().length < 2) return setError('El nombre debe tener al menos 2 caracteres')
    try {
      const datosForm = { nombre: form.nombre.trim(), descripcion: form.descripcion.trim() || null }
      if (editandoId) await categoriasApi.actualizar(editandoId, datosForm)
      else await categoriasApi.crear(datosForm)
      setMensaje(`Categoria "${datosForm.nombre}" guardada`)
      limpiar()
      recargar()
    } catch (err) {
      setError(err)
    }
  }

  const editar = (c) => {
    setEditandoId(c.id)
    setForm({ nombre: c.nombre, descripcion: c.descripcion || '' })
  }

  const eliminar = async (c) => {
    const aviso = c.total_productos ? ` Sus ${c.total_productos} productos quedaran sin categoria.` : ''
    if (!window.confirm(`¿Eliminar la categoria "${c.nombre}"?${aviso}`)) return
    setError(null)
    try {
      await categoriasApi.eliminar(c.id)
      setMensaje(`Categoria "${c.nombre}" eliminada`)
      recargar()
    } catch (err) {
      setError(err)
    }
  }

  return (
    <>
      <div className="encabezado"><h1>Categorias</h1></div>

      <Alerta tipo="exito" alCerrar={() => setMensaje(null)}>{mensaje}</Alerta>
      <Alerta alCerrar={() => setError(null)}>{error}</Alerta>
      <Alerta>{errorCarga}</Alerta>

      <form className="panel formulario" onSubmit={guardar} noValidate>
        <h2>{editandoId ? 'Editar categoria' : 'Nueva categoria'}</h2>
        <div className="fila-campos">
          <Campo etiqueta="Nombre *">
            <input name="nombre" value={form.nombre} onChange={cambiar} maxLength={60} />
          </Campo>
          <Campo etiqueta="Descripcion">
            <input name="descripcion" value={form.descripcion} onChange={cambiar} maxLength={300} />
          </Campo>
        </div>
        <div className="acciones">
          <button className="btn">{editandoId ? 'Guardar cambios' : 'Crear categoria'}</button>
          {editandoId && <button type="button" className="btn btn-secundario" onClick={limpiar}>Cancelar</button>}
        </div>
      </form>

      {cargando ? (
        <Cargando />
      ) : (
        <div className="tabla-contenedor">
          <table className="tabla">
            <thead>
              <tr><th>Nombre</th><th>Descripcion</th><th className="num">Productos</th><th>Acciones</th></tr>
            </thead>
            <tbody>
              {datos?.map((c) => (
                <tr key={c.id}>
                  <td><strong>{c.nombre}</strong></td>
                  <td>{c.descripcion || '-'}</td>
                  <td className="num">{c.total_productos}</td>
                  <td className="acciones-tabla">
                    <button type="button" className="btn btn-chico btn-secundario" onClick={() => editar(c)}>Editar</button>
                    <button type="button" className="btn btn-chico btn-peligro" onClick={() => eliminar(c)}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
