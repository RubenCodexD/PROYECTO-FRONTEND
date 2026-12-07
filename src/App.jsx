// =====================================================================
// App.jsx — MAPA DE RUTAS (QUE PANTALLA SE MUESTRA EN CADA URL)
// ---------------------------------------------------------------------
// Las rutas se anidan como capas:
//   1. RutaProtegida -> si no hay sesion, manda a /login
//   2. Layout        -> barra lateral + barra superior + <Outlet/> (la pagina)
//   3. RutaProtegida roles={['admin']} -> si no es admin, muestra "Sin permiso"
//
// IMPORTANTE: esto solo mejora la experiencia (oculta lo que no te toca).
// La seguridad real esta en el backend, que revisa token y rol en cada
// peticion (middlewares/auth.js del backend).
// =====================================================================
import { Route, Routes } from 'react-router-dom'
import { RutaProtegida } from './routes/RutaProtegida'
import { Layout } from './components/Layout'
import { Login } from './pages/Login'
import { Inicio } from './pages/Inicio'
import { Productos } from './pages/Productos'
import { ProductoFormulario } from './pages/ProductoFormulario'
import { StockBajo } from './pages/StockBajo'
import { NuevaVenta } from './pages/NuevaVenta'
import { Ventas } from './pages/Ventas'
import { VentaDetalle } from './pages/VentaDetalle'
import { Entradas } from './pages/Entradas'
import { Categorias } from './pages/Categorias'
import { Usuarios } from './pages/Usuarios'
import { NoEncontrado } from './pages/NoEncontrado'

export default function App() {
  return (
    <Routes>
      {/* Ruta publica */}
      <Route path="/login" element={<Login />} />

      {/* Rutas para cualquier usuario con sesion (vendedor y admin) */}
      <Route element={<RutaProtegida />}>
        <Route element={<Layout />}>
          <Route index element={<Inicio />} />                         {/* /           */}
          <Route path="productos" element={<Productos />} />           {/* /productos  */}
          <Route path="stock-bajo" element={<StockBajo />} />          {/* /stock-bajo */}
          <Route path="ventas" element={<Ventas />} />                 {/* /ventas     */}
          <Route path="ventas/nueva" element={<NuevaVenta />} />       {/* /ventas/nueva */}
          <Route path="ventas/:id" element={<VentaDetalle />} />       {/* /ventas/7  (:id es variable) */}

          {/* Solo administrador */}
          <Route element={<RutaProtegida roles={['admin']} />}>
            <Route path="productos/nuevo" element={<ProductoFormulario />} />
            <Route path="productos/:id/editar" element={<ProductoFormulario />} />
            <Route path="entradas" element={<Entradas />} />
            <Route path="categorias" element={<Categorias />} />
            <Route path="usuarios" element={<Usuarios />} />
          </Route>

          {/* Cualquier otra URL -> pagina 404 */}
          <Route path="*" element={<NoEncontrado />} />
        </Route>
      </Route>
    </Routes>
  )
}
