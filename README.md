# React Progresivo — Guía de Aprendizaje por Ramas

> Repositorio incremental para aprender React desde cero. Cada rama construye sobre la anterior, introduciendo nuevos conceptos de forma gradual y práctica.

---

## Como usar este repositorio

Cada rama representa una etapa de aprendizaje. Comienza en `01-intro` y avanza en orden. Cada rama tiene su propio `README.md` con explicaciones, objetivos y ejercicios.

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd react-progresivo

# Cambiar a la rama que deseas estudiar
git checkout 01-intro
```

---

## Indice de ramas

### `01-intro` — Introduccion a React

**Prerequisitos:** HTML, CSS, JavaScript básico (ES6+)

Punto de entrada al ecosistema React. Se construye una pequeña aplicacion sin herramientas complejas para entender qué hace React por debajo.

**Conceptos:**
- ¿Qué es React y por qué existe?
- JSX — sintaxis y reglas
- Componentes funcionales
- Props — pasar y recibir datos
- Renderizado condicional y listas con `.map()`
- Estructura basica de un proyecto con Vite

```bash
git checkout 01-intro
```

---

### `02-router` — Navegacion con React Router

**Prerequisitos:** rama `01-intro`

Las aplicaciones reales tienen multiples páginas. Esta rama introduce el enrutamiento del lado del cliente con React Router v6.

**Conceptos:**
- Instalacion y configuracion de React Router v6
- `<BrowserRouter>`, `<Routes>` y `<Route>`
- Rutas anidadas y layouts compartidos con `<Outlet>`
- `<Link>` y `<NavLink>` para navegacion
- Parametros de URL con `useParams`
- Navegacion programatica con `useNavigate`
- Filtros en la URL con `useSearchParams`
- Pagina 404 con ruta wildcard `path="*"`

```bash
git checkout 02-router
```

---

### `03-context` — Estado Global con Context API

**Prerequisitos:** rama `02-router`

Cuando multiples componentes distantes necesitan el mismo estado, prop drilling se vuelve un problema. Context API resuelve esto sin librerias externas.

**Conceptos:**
- El problema del prop drilling — qué es y por qué duele
- `createContext` y el objeto Context
- `Provider` — proveer valores al arbol de componentes
- `useContext` — consumir el contexto desde cualquier nivel
- Encapsular en un hook personalizado (`useTheme`, `useLang`)
- Multiples contextos coexistiendo en la misma app
- Cuando usar Context vs. cuando no usarlo

**Demo interactivo en `/contexto`:**
- Modo claro / oscuro aplicado globalmente via `data-theme` + CSS variables
- Multilenguaje (español / inglés) con función `t(key)`
- Comparacion lado a lado de prop drilling vs. Context

```bash
git checkout 03-context
```

---

## Roadmap futuro

| Rama | Tema |
|------|------|
| `04-hooks` | `useEffect`, `useRef`, `useMemo`, `useCallback`, hooks personalizados |
| `05-reducers` | `useReducer` y manejo de estado complejo |
| `06-performance` | `React.memo`, lazy loading, Suspense |
| `07-forms` | React Hook Form, validacion con Zod |
| `08-testing` | Vitest + Testing Library |
| `09-zustand` | Estado global con Zustand |

---

## Estructura de cada rama

```
/
├── README.md          # Objetivos, teoria y ejercicios de la rama
├── src/
│   ├── components/    # Componentes reutilizables
│   ├── pages/         # Paginas (a partir de 02-router)
│   ├── context/       # Contextos (a partir de 03-context)
│   └── main.jsx       # Punto de entrada
├── package.json
└── vite.config.js
```

---

## Tecnologias utilizadas

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/) — bundler y dev server
- [React Router v6](https://reactrouter.com/)
- JavaScript moderno (ES2022+)
