# `05-reducers` — useReducer

> Construye sobre `04-hooks`. Se enfoca en `useReducer`: su anatomía, patrones de uso recurrentes y un caso práctico completo.

---

## Instalación y arranque

```bash
npm install
npm run dev
```

---

## Qué se añadió en esta rama

| Archivo | Descripción |
|---------|-------------|
| `pages/ReducersHub.jsx` | Página de inicio: el problema que resuelven los reducers y referencia rápida |
| `pages/reducers/Intro.jsx` | Anatomía del reducer, comparación con useState, campos de estado relacionados |
| `pages/reducers/Patrones.jsx` | Formulario complejo, patrón async y undo/redo |
| `pages/GestorTareas.jsx` | Caso práctico: task manager completo con un solo useReducer |

---

## Rutas

| Path | Componente | Qué muestra |
|------|------------|-------------|
| `/` | `ReducersHub` | Introducción, motivación y referencia rápida |
| `/reducers/intro` | `Intro` | Anatomía, useState vs useReducer, campos relacionados |
| `/reducers/patrones` | `Patrones` | Form state, async state, undo/redo |
| `/tareas` | `GestorTareas` | Gestor de tareas interactivo |

---

## Ejemplos

### 1 — Anatomía (`/reducers/intro`)

La estructura mínima de un reducer y por qué funciona:

```js
function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENTAR': return { ...state, count: state.count + 1 }
    case 'RESET':       return initialState
    default:            return state   // siempre retornar el estado actual
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 })
dispatch({ type: 'INCREMENTAR' })
```

También incluye comparación lado a lado con `useState` para el mismo problema.

### 2 — Patrones (`/reducers/patrones`)

**Formulario complejo** — una acción genérica `SET_CAMPO` maneja todos los inputs:
```js
case 'SET_CAMPO':
  return { ...state, [action.campo]: action.valor, errors: { ...state.errors, [action.campo]: '' } }
```

**Patrón async** — los tres estados son mutuamente excluyentes por construcción:
```js
case 'FETCH_START':   return { status: 'loading', data: null,        error: null }
case 'FETCH_SUCCESS': return { status: 'success', data: action.data, error: null }
case 'FETCH_ERROR':   return { status: 'error',   data: null,        error: action.error }
```

**Undo/Redo** — historial con `past`, `present` y `future`:
```js
case 'UNDO':
  return { past: state.past.slice(0,-1), present: state.past.at(-1), future: [state.present, ...state.future] }
```

### 3 — Caso práctico (`/tareas`)

Gestor de tareas con las siguientes acciones:

| Acción | Qué hace |
|--------|----------|
| `AGREGAR` | Añade una tarea con título, prioridad y categoría |
| `ELIMINAR` | Elimina una tarea por ID |
| `SET_STATUS` | Avanza el status en el flujo: pendiente → en-progreso → hecho → pendiente |
| `SET_FILTRO` | Actualiza uno de los tres filtros (status, prioridad, categoría) |
| `LIMPIAR_HECHAS` | Elimina todas las tareas completadas |
| `TOGGLE_REDUCER` | Muestra/oculta el código del reducer en pantalla |
| `RESET` | Restaura el estado inicial |

---

## Estructura del proyecto

```
src/
├── App.jsx
├── context/
│   ├── ThemeContext.jsx
│   └── LangContext.jsx
├── pages/
│   ├── ReducersHub.jsx
│   ├── GestorTareas.jsx
│   ├── Layout.jsx
│   ├── NotFound.jsx
│   └── reducers/
│       ├── Intro.jsx
│       └── Patrones.jsx
└── index.css
```

---

## Qué explorar

1. **`/reducers/intro`** — el contador side-by-side muestra cómo la misma lógica se estructura diferente. Observa cómo con useReducer la intención de cada acción queda explícita.
2. **`/reducers/patrones` — Async** — haz clic en el ID `99` para ver el estado de error. Nota que es imposible tener `loading: true` y `error: 'algo'` al mismo tiempo.
3. **`/reducers/patrones` — Undo/Redo** — agrega y elimina notas; observa los contadores de historial y futuro cambiar.
4. **`/tareas` — Ver reducer** — activa el botón "Ver reducer" para ver el código exacto que maneja todas las interacciones de la página.
5. **`/tareas` — Stats clicables** — los números de la parte superior actúan como filtros de atajo.

---

## Rama anterior

```bash
git checkout 04-hooks
```

*Rama: `05-reducers` | Repositorio: React Progresivo*
