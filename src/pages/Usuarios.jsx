// =====================================================================
// pages/Usuarios.jsx — GESTION DE USUARIOS (solo admin)  (ruta /usuarios)
// ---------------------------------------------------------------------
// El admin crea vendedores (o admins), cambia su rol y los activa/desactiva.
// Backend: GET/POST /api/usuarios y PATCH /api/usuarios/:id
// La contrasena se envia al backend, que la cifra con bcrypt antes de guardarla.
// =====================================================================
import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useFetch } from '../hooks/useFetch'
import { usuariosApi } from '../api/usuarios'
import { Alerta } from '../components/Alerta'
import { Campo } from '../components/Campo'
import { Cargando } from '../components/Cargando'

const VACIO = { nombre: '', username: '', password: '', rol: 'vendedor' }

export function Usuarios() {
  const { usuario: yo } = useAuth()
  const { datos, cargando, error: errorCarga, recargar } = useFetch(() => usuariosApi.listar(), [])
  const [form, setForm] = useState(VACIO)
  const [errores, setErrores] = useState({})
  const [error, setError] = useState(null)
  const [mensaje, setMensaje] = useState(null)

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const crear = async (e) => {
    e.preventDefault()
    setError(null)
    const errs = {}
    if (form.nombre.trim().length < 3) errs.nombre = 'Minimo 3 caracteres'
    if (!/^[a-zA-Z0-9_.]{3,30}$/.test(form.username.trim())) errs.username = '3 a 30 letras, numeros, . o _'
    if (form.password.length < 6 || !/[A-Za-z]/.test(form.password) || !/\d/.test(form.password)) {
      errs.password = 'Minimo 6 caracteres con letras y numeros'
    }
    setErrores(errs)
    if (Object.keys(errs).length) return

    try {
      const nuevo = await usuariosApi.crear({ ...form, nombre: form.nombre.trim(), username: form.username.trim() })
      setMensaje(`Usuario "${nuevo.username}" creado como ${nuevo.rol}`)
      setForm(VACIO)
      recargar()
    } catch (err) {
      setError(err)
      if (err.detalles) setErrores(err.detalles)
    }
  }

  const actualizar = async (u, cambios) => {
    setError(null)
    try {
      await usuariosApi.actualizar(u.id, cambios)
      setMensaje(`Usuario "${u.username}" actualizado`)
      recargar()
    } catch (err) {
      setError(err)
    }
  }

  return (
    <>
      <div className="encabezado"><h1>Usuarios</h1></div>

      <Alerta tipo="exito" alCerrar={() => setMensaje(null)}>{mensaje}</Alerta>
      <Alerta alCerrar={() => setError(null)}>{error}</Alerta>
      <Alerta>{errorCarga}</Alerta>

      <form className="panel formulario" onSubmit={crear} noValidate>
        <h2>Nuevo usuario</h2>
        <div className="fila-campos">
          <Campo etiqueta="Nombre completo *" error={errores.nombre}>
            <input name="nombre" value={form.nombre} onChange={cambiar} />
          </Campo>
          <Campo etiqueta="Usuario *" error={errores.username}>
            <input name="username" value={form.username} onChange={cambiar} autoComplete="off" />
          </Campo>
        </div>
        <div className="fila-campos">
          <Campo etiqueta="Contrasena *" error={errores.password}>
            <input name="password" type="password" value={form.password} onChange={cambiar} autoComplete="new-password" />
          </Campo>
          <Campo etiqueta="Rol *" error={errores.rol}>
            <select name="rol" value={form.rol} onChange={cambiar}>
              <option value="vendedor">Vendedor</option>
              <option value="admin">Administrador</option>
            </select>
          </Campo>
        </div>
        <div className="acciones"><button className="btn">Crear usuario</button></div>
      </form>

      {cargando ? (
        <Cargando />
      ) : (
        <div className="tabla-contenedor">
          <table className="tabla">
            <thead>
              <tr><th>Nombre</th><th>Usuario</th><th>Rol</th><th>Estado</th><th>Acciones</th></tr>
            </thead>
            <tbody>
              {datos?.map((u) => (
                <tr key={u.id}>
                  <td>{u.nombre} {u.id === yo.id && <span className="texto-suave">(tu)</span>}</td>
                  <td>{u.username}</td>
                  <td>
                    <select
                      value={u.rol}
                      disabled={u.id === yo.id}
                      onChange={(e) => actualizar(u, { rol: e.target.value })}
                      aria-label={`Rol de ${u.username}`}
                    >
                      <option value="vendedor">vendedor</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td>
                    <span className={`badge ${u.activo ? 'badge-verde' : 'badge-gris'}`}>
                      {u.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td>
                    {u.id !== yo.id && (
                      <button
                        type="button"
                        className={`btn btn-chico ${u.activo ? 'btn-peligro' : 'btn-secundario'}`}
                        onClick={() => actualizar(u, { activo: !u.activo })}
                      >
                        {u.activo ? 'Desactivar' : 'Activar'}
                      </button>
                    )}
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
