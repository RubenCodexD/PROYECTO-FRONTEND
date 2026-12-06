// =====================================================================
// context/auth-context.js — EL "CONTEXTO" DE AUTENTICACION
// ---------------------------------------------------------------------
// Un Context de React permite compartir datos con TODOS los componentes
// sin pasarlos por props de uno en uno. Aqui solo se crea; el valor lo
// pone <AuthProvider> (AuthContext.jsx) y se lee con useAuth().
// (Esta en un archivo aparte para que el recargado rapido de Vite funcione)
// =====================================================================
import { createContext } from 'react'

export const AuthContext = createContext(null)
