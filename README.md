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
- Rutas anidadas y layouts compartidos
- `<Link>` y `<NavLink>` para navegacion
- Parametros de URL con `useParams`
- Navegacion programatica con `useNavigate`
- Pagina 404 con ruta catch-all

```bash
git checkout 02-router
```

---

### `03-state` — Estado Local

**Prerequisitos:** rama `02-router`

Los componentes necesitan recordar información y reaccionar a cambios. Esta rama explora el manejo de estado dentro de los componentes.

**Conceptos:**
- `useState` — declaracion y actualización de estado
- Re-renderizado reactivo
- Manejo de formularios controlados
- Multiples estados en un mismo componente
- Lifting state up — compartir estado entre componentes
- Inmutabilidad — por qué no mutar el estado directamente
- Estado derivado y cuando evitar duplicarlo

```bash
git checkout 03-state
```

---

### `04-hooks` — Hooks del Ciclo de Vida y Hooks Personalizados

**Prerequisitos:** rama `03-state`

React ofrece hooks integrados para efectos secundarios, optimizacion y logica reutilizable. Esta rama explora los mas importantes y enseña a crear los propios.

**Conceptos:**
- `useEffect` — efectos secundarios, dependencias y cleanup
- Peticiones a APIs con `fetch` dentro de `useEffect`
- `useRef` — referencias al DOM y valores persistentes sin re-render
- `useCallback` — memorizar funciones
- `useMemo` — memorizar valores calculados
- Hooks personalizados (`useLocalStorage`, `useFetch`, `useDebounce`)
- Reglas de los hooks

```bash
git checkout 04-hooks
```

---

### `05-context` — Estado Global con Context API

**Prerequisitos:** rama `04-hooks`

Cuando multiples componentes distantes necesitan el mismo estado, prop drilling se vuelve un problema. Context API resuelve esto sin librerias externas.

**Conceptos:**
- El problema del prop drilling
- `createContext` y el objeto Context
- `Provider` — proveer valores al arbol de componentes
- `useContext` — consumir el contexto
- Separar el contexto en su propio modulo
- Multiples contextos en una misma app
- Cuando usar Context vs. cuando no usarlo
- Patron: Context + `useReducer` como alternativa liviana a Redux

```bash
git checkout 05-context
```

---

## Roadmap futuro

| Rama | Tema |
|------|------|
| `06-reducers` | `useReducer` y manejo de estado complejo |
| `07-performance` | React.memo, lazy loading, Suspense |
| `08-forms` | React Hook Form, validacion con Zod |
| `09-testing` | Vitest + Testing Library |
| `10-zustand` | Estado global con Zustand |

---

## Estructura de cada rama

Cada rama contiene:

```
/
├── README.md          # Objetivos, teoria y ejercicios de la rama
├── src/
│   ├── components/    # Componentes del ejemplo principal
│   ├── pages/         # Paginas (a partir de 02-router)
│   ├── hooks/         # Hooks personalizados (a partir de 04-hooks)
│   ├── context/       # Contextos (a partir de 05-context)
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

