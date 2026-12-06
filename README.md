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

## Estructura del proyecto

```
index.html               # página base donde se monta React
vite.config.js           # configuración de Vite
src/styles.css           # estilos globales
```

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

```bash
npm run dev        # abre http://localhost:5173
npm run build      # compila a dist/
npm run lint       # revisa el código
```

## Bitácora de aportes (commits)

| # | Integrante | Rol | Qué se subió | Tecnologías |
|---|---|---|---|---|
| 1 | Ruben Mamani Estaca | Product Owner | Inicio del proyecto React con Vite, estilos base y este README | React, Vite, CSS |
