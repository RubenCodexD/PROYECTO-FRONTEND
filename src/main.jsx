// =====================================================================
// main.jsx — PUNTO DE ENTRADA DEL FRONTEND
// ---------------------------------------------------------------------
// index.html tiene un <div id="root"></div>; aqui React "dibuja" toda la
// aplicacion dentro de ese div (igual que en los laboratorios de React).
// =====================================================================
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import App from './App'
import './styles.css' // estilos globales de toda la app

createRoot(document.getElementById('root')).render(
  // StrictMode: ayuda a detectar errores en desarrollo (no afecta produccion)
  <StrictMode>
    {/* HashRouter: maneja las rutas con # (ej. /#/productos). Se usa porque
        GitHub Pages solo sirve archivos estaticos: con rutas normales, al
        recargar /productos daria 404. Con # siempre se carga index.html. */}
    <HashRouter>
      {/* AuthProvider: guarda QUIEN inicio sesion y lo comparte con todas
          las pantallas (ver context/AuthContext.jsx) */}
      <AuthProvider>
        <App />
      </AuthProvider>
    </HashRouter>
  </StrictMode>,
)
