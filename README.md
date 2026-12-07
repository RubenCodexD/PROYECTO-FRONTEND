# Gestor de Inventario para una Tienda — Frontend

## Descripción del proyecto

Una tienda pequeña lleva su stock en cuadernos o Excel y no sabe qué productos se están acabando. Este sistema registra **productos**, **entradas de mercadería** y **ventas**, y mantiene el stock siempre actualizado, avisando cuando un producto llega a su stock mínimo.

Este repositorio contiene el **frontend**: la interfaz web hecha con React. No se conecta a la base de datos: consume la API REST del backend.

- Repositorio del frontend: https://github.com/RubenCodexD/PROYECTO-FRONTEND
- Repositorio del backend: https://github.com/RubenCodexD/PROYECTO-BACKEND
- Aplicación desplegada: https://rubencodexd.github.io/PROYECTO-FRONTEND/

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
| **GitHub Actions + GitHub Pages** | Despliegue automático en cada push a `main` |

## Estructura del proyecto

```
index.html               # página base donde se monta React
vite.config.js           # configuración de Vite
src/styles.css           # estilos globales
src/main.jsx             # punto de entrada (HashRouter + AuthProvider)
src/App.jsx              # definición de rutas
src/api/                 # llamadas a la API (cliente.js + un archivo por recurso)
src/utils/formato.js     # formato de moneda (Bs) y fechas
src/context/             # AuthContext: usuario logueado, login y logout
src/routes/RutaProtegida.jsx  # exige sesión y, opcionalmente, un rol
src/components/          # Alerta, Campo, Cargando, Layout, EstadoStock
src/hooks/               # useAuth y useFetch
src/pages/               # una página por pantalla
.github/workflows/deploy.yml  # despliegue en GitHub Pages
```

## Pantallas y rutas

Se usa `HashRouter` (las URLs llevan `#/`) para que funcione en GitHub Pages sin configurar el servidor.

| Ruta | Acceso | Pantalla |
|---|---|---|
| `/login` | público | Inicio de sesión |
| `/` | vendedor y admin | Panel con el resumen del día y alertas de stock |
| `/productos` | vendedor y admin | Lista con búsqueda, filtro por categoría y stock bajo |
| `/stock-bajo` | vendedor y admin | Productos bajo el stock mínimo |
| `/productos/nuevo`, `/productos/:id/editar` | admin | Formulario de producto |
| `/categorias` | admin | CRUD de categorías |
| `/usuarios` | admin | Crear vendedores, cambiar rol, activar/desactivar |
| `/ventas/nueva` | vendedor y admin | Registrar una venta con varios productos |
| `/ventas` | vendedor y admin | Historial (el vendedor solo ve las suyas) |
| `/ventas/:id` | vendedor y admin | Detalle / recibo de una venta |
| `/entradas` | admin | Entradas de mercadería |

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
| `VITE_BASE` | Carpeta de publicación (la define el workflow de GitHub Pages) | `/PROYECTO-FRONTEND/` |

## Usuarios de prueba

| Rol | Usuario | Contraseña |
|---|---|---|
| Administrador | `admin` | `Admin123` |
| Vendedor | `vendedor` | `Vendedor123` |

## Regla de negocio

**El stock nunca puede quedar negativo y cada venta descuenta stock de forma consistente: si falla el registro de la venta, el stock no cambia. Se alerta de los productos bajo el stock mínimo.**

- La regla se **garantiza en el backend y la base de datos** (transacción con bloqueo de filas en la función `registrar_venta` y `CHECK (stock >= 0)`). Ver el README del backend.
- El frontend ayuda al usuario: no deja agregar al carrito más unidades que el stock disponible y marca en rojo los productos que lo excedan.
- Si aun así el backend rechaza la venta (por ejemplo, otro vendedor vendió antes), se muestra el mensaje del servidor y se recarga el stock real.
- Las alertas de stock bajo aparecen en el panel de inicio, en la lista de productos y en la pantalla **Stock bajo**.

## Manejo de errores

- Todas las peticiones pasan por `src/api/cliente.js`, que convierte cualquier error en un `ApiError` con el mensaje que envía el backend.
- Si el servidor no responde se muestra *"No se pudo conectar con el servidor"*.
- Si el token vence (401), se cierra la sesión automáticamente y se vuelve al login.
- Las rutas de administrador muestran *"Sin permiso"* a un vendedor (y el backend igual responde 403).
- Los formularios validan en el navegador y además muestran los errores por campo que devuelve el backend (`detalles`).

## Despliegue (GitHub Pages)

1. **Settings → Pages → Source: GitHub Actions**.
2. **Settings → Secrets and variables → Actions → Variables**: crear `VITE_API_URL` con la URL del backend desplegado (ej. `https://proyecto-backend.onrender.com/api`).
3. Cada push a `main` ejecuta `.github/workflows/deploy.yml`, que compila y publica la app.

## Bitácora de aportes (commits)

| # | Integrante | Rol | Qué se subió | Tecnologías |
|---|---|---|---|---|
| 1 | Ruben Mamani Estaca | Product Owner | Inicio del proyecto React con Vite, estilos base y este README | React, Vite, CSS |
| 2 | Maria Yuliana Flores Callari | Dev Frontend B | Cliente HTTP y servicios para consumir la API | Fetch API, variables de entorno de Vite |
| 3 | Brayan Chejo Larico | Dev Frontend A | Login, contexto de autenticación y rutas protegidas | React Router, Context API, localStorage |
| 4 | Maria Yuliana Flores Callari | Dev Frontend B | Layout, panel de inicio, lista de productos y alertas de stock | Hooks (`useFetch`), componentes |
| 5 | Brayan Chejo Larico | Dev Frontend A | Formularios de productos, categorías y usuarios con validación | Formularios controlados de React |
| 6 | Maria Yuliana Flores Callari | Dev Frontend B | Registro de ventas (carrito), historial, detalle y entradas | React, manejo de errores de la API |
| 7 | Brayan Chejo Larico | Dev Frontend A | Enrutamiento principal y punto de entrada de la app | React Router (`HashRouter`) |
| 8 | Ruben Mamani Estaca | Product Owner | Despliegue automático en GitHub Pages | GitHub Actions, GitHub Pages |
| 9 | Maria Yuliana Flores Callari | Dev Frontend B | Revisión final y cierre del README | Markdown |

---

## GRUPO TECNOLOGÍAS EMERGENTES I

**Paralelo:** 6to "C"

**Integrantes:**

1.- Ruben Mamani Estaca — Líder (Product Owner)<br>
CI: 10071551<br>
RU: 200075669

2.- Jhonathan Josue Cahuaya Mamani — Dev Backend B<br>
CI: 11074983<br>
RU: 200088053

3.- Cesar Quenallata Silvestre — Dev Backend A<br>
CI: 12514849<br>
RU: 200088187

4.- Maria Yuliana Flores Callari — Dev Frontend B<br>
CI: 14591286<br>
RU: 200088217

5.- Brayan Chejo Larico — Dev Frontend A<br>
CI: 13676942<br>
RU: 200091127