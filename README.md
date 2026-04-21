# `02-router` — React Router v6

> Construye sobre `01-intro`. Convierte la app de una sola página en una aplicación multi-página con navegación del lado del cliente.

---

## Instalación y arranque

```bash
npm install
npm run dev
```

---

## Tipos de rutas demostradas

| Tipo | Path | Componente |
|------|------|------------|
| Índice (index) | `/` | `Home` |
| Estática | `/productos` | `Productos` |
| Dinámica | `/productos/:id` | `ProductoDetalle` |
| Estática | `/usuarios` | `Usuarios` |
| Dinámica | `/usuarios/:id` | `UsuarioDetalle` |
| Wildcard (404) | `*` | `NotFound` |

---

## Hooks de React Router usados

| Hook | Dónde | Para qué |
|------|-------|----------|
| `useParams` | `ProductoDetalle`, `UsuarioDetalle` | Leer el segmento dinámico `:id` de la URL |
| `useNavigate` | `ProductoDetalle`, `UsuarioDetalle`, `NotFound` | Navegación programática y `navigate(-1)` |
| `useSearchParams` | `Productos`, `Usuarios` | Sincronizar filtros con la URL (`?busqueda=...`) |
| `useLocation` | `NotFound` | Leer la ruta que falló |

---

## Estructura del proyecto

```
src/
├── App.jsx              # BrowserRouter + árbol de rutas
├── pages/
│   ├── Layout.jsx       # NavLink + Outlet (ruta padre compartida)
│   ├── Home.jsx         # Ruta índice "/"
│   ├── Productos.jsx    # Lista con useSearchParams
│   ├── ProductoDetalle.jsx  # useParams + useNavigate
│   ├── Usuarios.jsx     # Lista con useSearchParams
│   ├── UsuarioDetalle.jsx   # useParams + useNavigate
│   └── NotFound.jsx     # Wildcard "*" + useLocation
├── tabla/
│   └── datos.js         # 10 productos y 6 usuarios con datos completos
└── components/          # Tarjeta, TarjetaUsuario, etc. (de 01-intro)
```

---

## Qué explorar

1. **Busca en `/productos`** — observa cómo los parámetros `?busqueda=` y `?categoria=` aparecen en la URL. El filtro es bookmarkable.
2. **Entra a un producto** — ve cómo cambia la URL a `/productos/3`. El botón "Volver" usa `navigate(-1)`.
3. **Navega entre usuarios** — los botones anterior/siguiente usan `navigate('/usuarios/:id')`.
4. **Visita una ruta inventada** — escribe `/xyz` en la barra. La ruta `*` captura todo lo demás.
5. **NavLink activo** — observa cómo el link resaltado en la barra superior cambia automáticamente.

---

## Siguiente rama

```bash
git checkout 03-state
```

*Rama: `02-router` | Repositorio: React Progresivo*
