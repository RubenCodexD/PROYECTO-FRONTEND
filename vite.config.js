// =====================================================================
// vite.config.js — CONFIGURACION DE VITE (servidor de desarrollo y build)
// ---------------------------------------------------------------------
// npm run dev   -> levanta la app en http://localhost:5173
// npm run build -> genera la carpeta dist/ (la que se publica en GitHub Pages)
// =====================================================================
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Plugin para que Vite entienda JSX (el HTML dentro de JavaScript de React)
  plugins: [react()],
  // "base" = carpeta donde vivira la app publicada.
  // En GitHub Pages la app esta en https://usuario.github.io/<nombre-del-repo>/
  // por eso el workflow (.github/workflows/deploy.yml) define VITE_BASE.
  // En local no existe VITE_BASE y se usa "/".
  base: process.env.VITE_BASE || '/',
})
