# `04-hooks` — React Hooks

> Construye sobre `03-context`. Presenta los hooks más comunes de React con demos interactivos, y los aplica todos en una tienda en línea funcional.

---

## Instalación y arranque

```bash
npm install
npm run dev
```

---

## Qué se añadió en esta rama

### Páginas de referencia (`/hooks/*`)

| Archivo | Hook | Qué demuestra |
|---------|------|---------------|
| `pages/hooks/UseState.jsx` | `useState` | Contador, toggle, input controlado, estado con objeto |
| `pages/hooks/UseEffect.jsx` | `useEffect` | Reloj con cleanup, fetch simulado con deps, listener de resize |
| `pages/hooks/UseRef.jsx` | `useRef` | Referencia al DOM, cronómetro con interval ref, contador de renders |
| `pages/hooks/UseContextHook.jsx` | `useContext` | Carrito inline con Provider + patrón de custom hook |
| `pages/hooks/UseReducer.jsx` | `useReducer` | Lista de tareas con acciones ADD / TOGGLE / ELIMINAR / LIMPIAR |
| `pages/hooks/UseMemo.jsx` | `useMemo` | Filtrar y ordenar 500 productos, deps selectivas |
| `pages/hooks/UseCallback.jsx` | `useCallback` | Comparación lado a lado con `React.memo`, contadores de render |
| `pages/hooks/UseCustomHook.jsx` | Custom Hooks | `useDebounce`, `useLocalStorage`, `useToggle`, `usePrevious` |

### Tienda en línea (`/tienda`)

Demo integrador que usa **9 hooks** en un solo feature cohesivo:

| Hook | Dónde | Para qué |
|------|-------|----------|
| `useState` | `TiendaInterna` | Búsqueda, categoría, orden, carga, toast, modal activo |
| `useEffect` ×4 | `TiendaInterna` + `CartProvider` | Carga inicial, ocultar toast, cargar y persistir carrito |
| `useRef` | `TiendaInterna` | Enfocar input de búsqueda al limpiar |
| `useMemo` | `TiendaInterna` | Filtrar y ordenar productos (solo recalcula con deps relevantes) |
| `useCallback` | `TiendaInterna` | Estabilizar `handleAgregar` para `React.memo` |
| `useReducer` | `CartProvider` | Gestión del carrito con acciones ADD / REMOVE / SET_QTY / CLEAR |
| `useContext` | `useCart()` | Consumir el carrito en cualquier componente sin prop drilling |
| `React.memo` | `TarjetaProducto` | Evitar re-renders innecesarios de las tarjetas |
| `useDebounce` | `TiendaInterna` | Custom hook: retrasa el filtrado 300ms tras dejar de escribir |

Cada badge de hook en la barra superior es **clicable** y muestra un modal con dónde y cómo se usa ese hook específicamente en la tienda.

El carrito persiste en `localStorage` entre recargas de página.

### Contexto nuevo

| Archivo | Qué hace |
|---------|----------|
| `context/CartContext.jsx` | `CartProvider` con `useReducer` + `useEffect` para persistencia. Expone `useCart()` |

---

## Rutas

| Path | Componente | Descripción |
|------|------------|-------------|
| `/` | `HooksHub` | Menú principal con tarjetas para cada hook |
| `/hooks/use-state` | `UseState` | Demo de `useState` |
| `/hooks/use-effect` | `UseEffect` | Demo de `useEffect` |
| `/hooks/use-ref` | `UseRef` | Demo de `useRef` |
| `/hooks/use-context` | `UseContextHook` | Demo de `useContext` |
| `/hooks/use-reducer` | `UseReducer` | Demo de `useReducer` |
| `/hooks/use-memo` | `UseMemo` | Demo de `useMemo` |
| `/hooks/use-callback` | `UseCallback` | Demo de `useCallback` |
| `/hooks/custom` | `UseCustomHook` | Demo de custom hooks |
| `/tienda` | `Tienda` | Tienda en línea integradora |

---

## Estructura del proyecto

```
src/
├── App.jsx
├── context/
│   ├── ThemeContext.jsx      # tema light/dark (rama 03)
│   ├── LangContext.jsx       # idioma es/en (rama 03)
│   └── CartContext.jsx       # carrito con useReducer + localStorage
├── pages/
│   ├── HooksHub.jsx          # menú principal de hooks
│   ├── Tienda.jsx            # tienda integradora
│   ├── Layout.jsx
│   └── hooks/
│       ├── UseState.jsx
│       ├── UseEffect.jsx
│       ├── UseRef.jsx
│       ├── UseContextHook.jsx
│       ├── UseReducer.jsx
│       ├── UseMemo.jsx
│       ├── UseCallback.jsx
│       └── UseCustomHook.jsx
└── index.css
```

---

## Qué explorar

1. **`/hooks/*`** — cada página tiene demos interactivos + snippets del código real usado.
2. **`/tienda` — badges de hooks** — haz clic en cualquier badge para ver exactamente dónde y cómo se usa ese hook dentro de la tienda.
3. **Carrito persistente** — agrega productos, recarga la página. El carrito sobrevive gracias a `useEffect` + `localStorage` en `CartProvider`.
4. **Debounce en acción** — escribe rápido en el buscador de la tienda; el filtrado solo se ejecuta cuando pausas 300ms (`useDebounce`).
5. **`React.memo` + `useCallback`** — abre DevTools → Profiler para ver que las tarjetas de productos no re-renderizan al cambiar filtros o el toast.

---

## Rama anterior

```bash
git checkout 03-context
```

*Rama: `04-hooks` | Repositorio: React Progresivo*
