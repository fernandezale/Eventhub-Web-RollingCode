# TICKETO

Frontend de **TICKETO**, una plataforma de venta de tickets para eventos
(fiestas, festivales, recitales, teatro, ferias y gastronomía).
Construido con React, TypeScript, Vite y Tailwind CSS.

<p align="center">
  <img src="https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/React_Router-F44250?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router">
  <img src="https://img.shields.io/badge/react--hook--form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white" alt="react-hook-form">
  <img src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint">
  <img src="https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white" alt="pnpm">
</p>

> Estado: proyecto en desarrollo. La landing pública, la autenticación contra
> el backend y el panel de gestión de eventos (con datos de ejemplo) están
> implementados. La compra de entradas y la app móvil todavía son maquetas.

## Funcionalidades actuales

### Landing pública (`/`)

- **Hero** con el evento principal destacado y un QR de ejemplo.
- **Carrusel de próximos eventos** (`EventsCarousel`): scroll horizontal con
  autoplay, pausa al pasar el mouse / enfocar / interactuar, flechas de
  navegación y respeto por `prefers-reduced-motion`.
- **Grilla de eventos** (`EventsGrid`): filtros por categoría generados desde
  los datos (`Todos`, `Música & Recitales`, `Gastronomía & Ferias`,
  `Teatro & Stand Up`, `Otros`) y grid responsive de 1 a 4 columnas.
- **Detalle de evento** (`EventDetail`): modal con la información del evento
  seleccionado, que se abre desde las cards del carrusel o de la grilla.
- **Sección "Así funciona"**: pasos de compra en la web, acceso a la entrada en
  la app y escaneo del QR en la puerta.
- **Banner de la app móvil**: botones de descarga (Google Play / App Store)
  como maqueta.
- **Carrusel de sponsors**: marquee automático con las marcas de ejemplo,
  también adaptado a `prefers-reduced-motion`.

### Autenticación

- **Navbar y footer** con enlaces según el rol del usuario (`visitor`,
  `cliente`, `organizador`, `superAdmin`).
- **Modales de login, registro y verificación de email** (`Login`, `Register`,
  `VerificationCode`) integrados al `Layout`.
- **`AuthContext`** que consulta la API del backend:
  - `GET /api/auth/me` (sesión actual con cookie `httpOnly`)
  - `POST /api/auth/login`
  - `POST /api/auth/logout`
  - `POST /api/auth/register`
  - `POST /api/auth/verify-email`
- La URL del backend se toma de `VITE_API_URL` y por defecto es
  `https://eventhub-event-rollingcode-backend.onrender.com`.

### Panel de administración (`/admin`)

- Ruta protegida con `ProtectedRoute`: solo accesible para usuarios
  autenticados con rol `organizador` o `superAdmin` (si no, redirige a `/`).
- Listado de **Mis Eventos** con imagen, fecha, ubicación, categoría, estado
  (`disponible`, `agotado`, `cancelado`) y barra de ocupación calculada a
  partir de la capacidad y las entradas disponibles.
- Creación y edición de eventos mediante un modal con validación
  (`react-hook-form`), y eliminación con confirmación.
- Actualmente trabaja con los datos de ejemplo en memoria; las llamadas reales
  al backend están marcadas con `TODO` (GET, POST, PUT, DELETE).

### Página 404

- Ruta comodín (`*`) con diseño propio, enlace para volver al inicio y
  estilos en `src/pages/page404.css`.

## Stack

- **React 19** + **TypeScript**
- **Vite 8** como bundler y dev server (HMR)
- **React Router 8** para el enrutado del lado del cliente (imports desde
  `react-router`, no `react-router-dom`)
- **Tailwind CSS 4** (CSS-first, integrado con `@tailwindcss/vite`, sin
  archivos de configuración)
- **react-hook-form** para los formularios
- **ESLint 10** (flat config) + `typescript-eslint`
- **React Compiler** habilitado vía `babel-plugin-react-compiler`

## Requisitos

- Node.js 20.19+ (o 22.12+)
- [pnpm](https://pnpm.io/) 9 o superior

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

## Instalación

```bash
pnpm install
```

## Scripts

| Comando        | Descripción                                                                       |
| -------------- | --------------------------------------------------------------------------------- |
| `pnpm dev`     | Inicia el servidor de desarrollo con HMR (por defecto en `http://localhost:5173`) |
| `pnpm build`   | Verifica tipos con `tsc -b` y genera el build de producción en `dist/`            |
| `pnpm preview` | Sirve localmente el build de producción                                           |
| `pnpm lint`    | Ejecuta ESLint sobre todo el proyecto                                             |

### Inicio rápido

```bash
pnpm install
pnpm dev
```

Por defecto la app apunta al backend desplegado en Render
(`https://eventhub-event-rollingcode-backend.onrender.com`). Para usar un
backend local u otro entorno, definí `VITE_API_URL` en un archivo `.env`
(por ejemplo `VITE_API_URL=http://localhost:5300`).

## Estructura del proyecto

```
.
├── index.html                     # Entry HTML (monta #root)
├── public/                        # Assets estáticos servidos tal cual
├── src/
│   ├── main.tsx                   # createRoot + BrowserRouter
│   ├── App.tsx                    # AuthProvider + AppRouter
│   ├── index.css                  # Tailwind y tokens de color (@theme)
│   ├── routes/
│   │   └── AppRouter.tsx          # Definición de rutas
│   ├── context/
│   │   ├── AuthContext.tsx        # Sesión y llamadas a /api/auth/*
│   │   └── auth.ts                # Tipos, API_BASE y hook useAuth
│   ├── components/
│   │   ├── Layout.tsx             # Shell con Navbar, Footer y modales de auth
│   │   ├── Navbar.tsx             # Navegación según rol
│   │   ├── Footer.tsx             # Enlaces, redes y copyright
│   │   ├── Login.tsx              # Modal de inicio de sesión
│   │   ├── Register.tsx           # Modal de registro
│   │   ├── VerificationCode.tsx   # Modal de verificación de email
│   │   ├── ProtectedRoute.tsx     # Guard de rutas por rol
│   │   ├── EventCarrusel.tsx      # Carrusel de próximos eventos
│   │   ├── EventsGrid.tsx         # Grilla de eventos con filtros
│   │   ├── EventCard.tsx          # Card de evento
│   │   ├── EventDetail.tsx        # Modal de detalle
│   │   └── SponsorsCarousel.tsx   # Marquee de sponsors
│   ├── pages/
│   │   ├── Home.tsx               # Landing pública
│   │   ├── Admin.tsx              # Panel "Mis Eventos"
│   │   └── page404.tsx            # Página de error 404
│   ├── data/
│   │   ├── PlaceholderEvents.tsx  # Eventos de ejemplo
│   │   └── sponsors.ts            # Sponsors de ejemplo
│   ├── hooks/
│   │   └── usePrefersReducedMotion.ts
│   ├── utils/
│   │   └── eventFormatters.ts     # Formato de fecha y estado de evento
│   ├── types/
│   │   └── event.ts               # Tipos Event y Sponsor
│   └── assets/                    # Imágenes y SVGs importados por el bundler
├── vite.config.ts                 # React + Tailwind + React Compiler
├── tsconfig*.json                 # Configuración de TypeScript
└── eslint.config.js
```

## Enrutado

`main.tsx` envuelve la app en `BrowserRouter`, `App.tsx` agrega el
`AuthProvider` y `AppRouter.tsx` declara las rutas. La ruta `/` renderiza
`Layout`, que dibuja navbar, footer y el contenido con `<Outlet />`:

| Ruta      | Página     | Acceso                                                |
| --------- | ---------- | ----------------------------------------------------- |
| `/`       | `Home`     | Público                                               |
| `/admin`  | `Admin`    | `organizador` y `superAdmin` (requiere sesión)        |
| `*`       | `Page404`  | Público                                               |

Para agregar una página: creá el componente en `src/pages/` y sumá un
`<Route>` dentro de `AppRouter.tsx`.

## Estilos y paleta

Los estilos globales entran por `@import "tailwindcss";` en `src/index.css`.
Los colores viven únicamente en el bloque `@theme` de ese archivo (fondos
`bg-base` / `bg-surface` / `bg-elevated`, textos `text-primary` /
`text-muted`, acentos violeta, cian y menta, etc.) y se consumen mediante las
utilidades de Tailwind. No se usan colores literales ni la paleta por defecto
de Tailwind en el código nuevo.

## Verificación

No hay tests ni test runner instalado. Para validar un cambio:

```bash
pnpm build
pnpm lint
```
