// components/Layout.jsx — ESTRUCTURA COMUN DE LAS PANTALLAS
// Barra lateral con el menu + barra superior con el usuario y "Cerrar
// sesion" + <Outlet /> donde React Router dibuja la pagina actual.
// El menu se filtra por rol: el vendedor no ve Entradas/Categorias/Usuarios.
// (Ocultar el enlace no es seguridad: el backend igual responde 403.)

import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const enlaces = [
  { to: '/', texto: 'Inicio', fin: true },
  { to: '/ventas/nueva', texto: 'Nueva venta' },
  { to: '/ventas', texto: 'Historial de ventas', fin: true },
  { to: '/productos', texto: 'Productos' },
  { to: '/stock-bajo', texto: 'Stock bajo' },
  { to: '/entradas', texto: 'Entradas de mercaderia', roles: ['admin'] },
  { to: '/categorias', texto: 'Categorias', roles: ['admin'] },
  { to: '/usuarios', texto: 'Usuarios', roles: ['admin'] },
]

export function Layout() {
  const { usuario, cerrarSesion } = useAuth()
  const navigate = useNavigate()

  const salir = () => {
    cerrarSesion()
    navigate('/login', { replace: true })
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="marca">
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="28" height="28" />
          <span>Mi Tienda</span>
        </div>
        <nav>
          {enlaces
            .filter((e) => !e.roles || e.roles.includes(usuario.rol))
            .map((e) => (
              <NavLink key={e.to} to={e.to} end={e.fin} className="nav-enlace">
                {e.texto}
              </NavLink>
            ))}
        </nav>
      </aside>

      <div className="contenido">
        <header className="topbar">
          <div>
            <strong>{usuario.nombre}</strong>
            <span className={`badge badge-${usuario.rol === 'admin' ? 'azul' : 'gris'}`}>{usuario.rol}</span>
          </div>
          <button type="button" className="btn btn-secundario" onClick={salir}>
            Cerrar sesion
          </button>
        </header>
        <main className="pagina">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
