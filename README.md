# EventHub Web

Frontend de **EventHub**, una plataforma de venta de tickets para eventos.
Construido con React, TypeScript, Vite y Tailwind CSS.

> Estado: proyecto en desarrollo. Actualmente incluye el esqueleto de la
> aplicación (router, layout y una página de verificación de estilos), sin
> funcionalidad de negocio implementada todavía.

## Stack

- **React 19** + **TypeScript**
- **Vite 8** como bundler y dev server (HMR)
- **React Router 8** para el enrutado del lado del cliente
- **Tailwind CSS 4** (integrado con `@tailwindcss/vite`)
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

## Estructura del proyecto

```
.
├── index.html                 # Entry HTML (monta #root)
├── public/                    # Assets estáticos servidos tal cual
├── src/
│   ├── main.tsx               # createRoot + BrowserRouter
│   ├── App.tsx                # Raíz de la aplicación
│   ├── App.css                # Hoja global con Tailwind
│   ├── routes/
│   │   └── AppRouter.tsx      # Definición de rutas
│   ├── components/
│   │   └── Layout.tsx         # Layout con <Outlet/> (navbar/footer pendientes)
│   ├── pages/
│   │   └── Home.tsx           # Página principal (placeholder)
│   └── assets/                # Imágenes y SVGs importados por el bundler
├── vite.config.ts             # React + Tailwind + React Compiler
├── tsconfig*.json             # Configuración de TypeScript
└── eslint.config.js
```

## Enrutado

`main.tsx` envuelve la app en `BrowserRouter` y `AppRouter.tsx` declara las
rutas. La ruta `/` renderiza `Layout`, que a su vez dibuja sus hijos mediante
`<Outlet />`:

```tsx
<Routes>
  <Route path="/" element={<Layout />}>
    <Route index element={<Home />} />
    {/* nuevas rutas acá */}
  </Route>
</Routes>
```

Para agregar una página: creá el componente en `src/pages/` y sumá un
`<Route>` dentro de `AppRouter.tsx`.

## Estilos

```css
@import "tailwindcss";
```

