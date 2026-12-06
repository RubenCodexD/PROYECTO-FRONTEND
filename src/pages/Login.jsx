// =====================================================================
// pages/Login.jsx — PANTALLA DE INICIO DE SESION   (ruta /login)
// ---------------------------------------------------------------------
// 1. Valida en el navegador que no esten vacios los campos.
// 2. Llama a iniciarSesion() de AuthContext -> POST /api/auth/login
// 3. Si el backend responde error (401 "Usuario o contrasena incorrectos")
//    lo muestra con <Alerta>. Si va bien, guarda el token y entra a la app.
// =====================================================================
import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Alerta } from '../components/Alerta'
import { Campo } from '../components/Campo'

export function Login() {
  const { usuario, iniciarSesion } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [form, setForm] = useState({ username: '', password: '' })
  const [errores, setErrores] = useState({})
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)

  // Si ya hay sesion, no tiene sentido ver el login
  if (usuario) return <Navigate to="/" replace />

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const enviar = async (e) => {
    e.preventDefault()
    setError(null)

    // Validacion en el front (para ayudar al usuario). El back valida de nuevo.
    const nuevosErrores = {}
    if (!form.username.trim()) nuevosErrores.username = 'Ingrese su usuario'
    if (!form.password) nuevosErrores.password = 'Ingrese su contrasena'
    setErrores(nuevosErrores)
    if (Object.keys(nuevosErrores).length) return

    setEnviando(true) // deshabilita el boton para no enviar dos veces
    try {
      // POST /api/auth/login (ver context/AuthContext.jsx)
      await iniciarSesion(form.username.trim(), form.password)
      // Vuelve a la pagina que queria ver antes del login (o al inicio)
      navigate(location.state?.desde || '/', { replace: true })
    } catch (err) {
      setError(err) // ej. 401 "Usuario o contrasena incorrectos"
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="login-fondo">
      <form className="login-tarjeta" onSubmit={enviar} noValidate>
        <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="48" height="48" />
        <h1>Gestor de Inventario</h1>
        <p className="texto-suave">Inicie sesion para continuar</p>

        <Alerta>{error}</Alerta>

        <Campo etiqueta="Usuario" error={errores.username}>
          <input name="username" value={form.username} onChange={cambiar} autoComplete="username" autoFocus />
        </Campo>
        <Campo etiqueta="Contrasena" error={errores.password}>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={cambiar}
            autoComplete="current-password"
          />
        </Campo>

        <button className="btn btn-bloque" disabled={enviando}>
          {enviando ? 'Ingresando...' : 'Ingresar'}
        </button>

        <p className="texto-suave texto-pequeno">
          Prueba: <code>admin / Admin123</code> o <code>vendedor / Vendedor123</code>
        </p>
      </form>
    </div>
  )
}
