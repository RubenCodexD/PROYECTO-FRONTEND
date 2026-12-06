# Gestor de Inventario para una Tienda — Frontend

## Descripción del proyecto

Una tienda pequeña lleva su stock en cuadernos o Excel y no sabe qué productos se están acabando. Este sistema registra **productos**, **entradas de mercadería** y **ventas**, y mantiene el stock siempre actualizado, avisando cuando un producto llega a su stock mínimo.

Este repositorio contiene el **frontend**: la interfaz web hecha con React. No se conecta a la base de datos: consume la API REST del backend.

- Repositorio del frontend: https://github.com/RubenCodexD/PROYECTO-FRONTEND
- Repositorio del backend: https://github.com/RubenCodexD/PROYECTO-BACKEND

**Roles del sistema:** *Vendedor* (registra ventas) y *Administrador* (gestiona productos, categorías, entradas y usuarios).

## Integrantes y roles

| N° | Integrante | Rol en Scrum | Responsabilidad principal |
|---|---|---|---|
| 1 | Ruben Mamani Estaca (líder) | Product Owner | Visión del producto, backlog, validación de entregas, despliegue y presentación |
| 2 | Cesar Quenallata Silvestre | Dev Backend A | API REST, modelos de datos y CRUD principal |
| 3 | Jhonathan Josue Cahuaya Mamani | Dev Backend B | Autenticación JWT, roles y permisos, validaciones y regla de negocio |
| 4 | Brayan Chejo Larico | Dev Frontend A | Estructura del proyecto React, rutas protegidas, login y formularios |
| 5 | Maria Yuliana Flores Callari | Dev Frontend B | Vistas principales, consumo de la API, manejo de errores y README |

## Tecnologías

| Tecnología | Para qué se usa |
|---|---|
| **React 19** | Librería para construir la interfaz con componentes |
| **Vite** | Servidor de desarrollo y compilación (`npm run dev`, `npm run build`) |
| **CSS propio** | Estilos de la aplicación (`src/styles.css`) |
| **Fetch API** | Llamadas HTTP al backend (`src/api/cliente.js`) |
| **React Router** | Rutas de la aplicación y rutas protegidas por rol |
| **Context API** | Compartir el usuario logueado en toda la app (`AuthContext`) |
| **Hooks personalizados** | `useFetch` para cargar datos con estados de carga y error |

## Estructura del proyecto

```
index.html               # página base donde se monta React
vite.config.js           # configuración de Vite
src/styles.css           # estilos globales
src/api/                 # llamadas a la API (cliente.js + un archivo por recurso)
src/utils/formato.js     # formato de moneda (Bs) y fechas
src/context/             # AuthContext: usuario logueado, login y logout
src/routes/RutaProtegida.jsx  # exige sesión y, opcionalmente, un rol
src/components/          # Alerta, Campo, Cargando, Layout, EstadoStock
src/hooks/               # useAuth y useFetch
src/pages/               # una página por pantalla
```

## Pantallas y rutas

| Ruta | Acceso | Pantalla |
|---|---|---|
| `/login` | público | Inicio de sesión |
| `/` | vendedor y admin | Panel con el resumen del día y alertas de stock |
| `/productos` | vendedor y admin | Lista con búsqueda, filtro por categoría y stock bajo |
| `/stock-bajo` | vendedor y admin | Productos bajo el stock mínimo |
| `/productos/nuevo`, `/productos/:id/editar` | admin | Formulario de producto |
| `/categorias` | admin | CRUD de categorías |
| `/usuarios` | admin | Crear vendedores, cambiar rol, activar/desactivar |

## Instalación y ejecución

### Requisitos
- Node.js 20 o superior
- El **backend corriendo** (https://github.com/RubenCodexD/PROYECTO-BACKEND)

### Pasos
```bash
git clone https://github.com/RubenCodexD/PROYECTO-FRONTEND.git
cd PROYECTO-FRONTEND
npm install
```

Crear el archivo `.env` copiando `.env.example` (ver *Variables de entorno*).

```bash
npm run dev        # abre http://localhost:5173
npm run build      # compila a dist/
npm run lint       # revisa el código
```

## Variables de entorno

El frontend **no** usa las claves de Supabase: solo conoce la dirección del backend.

| Variable | Descripción | Ejemplo |
|---|---|---|
| `VITE_API_URL` | URL base de la API del backend | `http://localhost:3000/api` |

## Usuarios de prueba

| Rol | Usuario | Contraseña |
|---|---|---|
| Administrador | `admin` | `Admin123` |
| Vendedor | `vendedor` | `Vendedor123` |

## Manejo de errores

- Todas las peticiones pasan por `src/api/cliente.js`, que convierte cualquier error en un `ApiError` con el mensaje que envía el backend.
- Si el servidor no responde se muestra *"No se pudo conectar con el servidor"*.
- Si el token vence (401), se cierra la sesión automáticamente y se vuelve al login.
- Las rutas de administrador muestran *"Sin permiso"* a un vendedor (y el backend igual responde 403).
- Los formularios validan en el navegador y además muestran los errores por campo que devuelve el backend (`detalles`).

## Bitácora de aportes (commits)

| # | Integrante | Rol | Qué se subió | Tecnologías |
|---|---|---|---|---|
| 1 | Ruben Mamani Estaca | Product Owner | Inicio del proyecto React con Vite, estilos base y este README | React, Vite, CSS |
| 2 | Maria Yuliana Flores Callari | Dev Frontend B | Cliente HTTP y servicios para consumir la API | Fetch API, variables de entorno de Vite |
| 3 | Brayan Chejo Larico | Dev Frontend A | Login, contexto de autenticación y rutas protegidas | React Router, Context API, localStorage |
| 4 | Maria Yuliana Flores Callari | Dev Frontend B | Layout, panel de inicio, lista de productos y alertas de stock | Hooks (`useFetch`), componentes |
| 5 | Brayan Chejo Larico | Dev Frontend A | Formularios de productos, categorías y usuarios con validación | Formularios controlados de React |
