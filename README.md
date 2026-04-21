# `01-intro` — Introducción a React

> Rama inicial del repositorio incremental. Sin dependencias externas más allá de React y Vite.

---

## Instalación y arranque

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en el navegador.

---

## Qué cubre esta rama

La aplicación es una guía interactiva con 7 secciones navegables, cada una con ejemplos en vivo y bloques de código.

| Sección | Contenido |
|---------|-----------|
| **01 — El Problema** | Por qué el DOM manual se rompe; qué resuelve React |
| **02 — Componentes** | JSX, componentes funcionales, árbol de componentes |
| **03 — Props** | Paso de datos padre→hijo, flujo unidireccional |
| **04 — Eventos** | `onClick`, `onChange`, `onSubmit`, el objeto `e` |
| **05 — State** | `useState`, inputs controlados, props vs state |
| **06 — Tipos** | Funcional vs clase, presentacional vs contenedor |
| **07 — Demo Final** | Tabla de productos con búsqueda y filtro en vivo |

---

## Estructura del proyecto

```
src/
├── App.jsx                  # Navegación por tabs (usa useState)
├── index.css                # Estilos globales
├── main.jsx                 # Punto de entrada
│
├── components/              # Componentes reutilizables
│   ├── Saludo.jsx           # Componente básico con props
│   ├── Tarjeta.jsx          # Props con distintos tipos
│   ├── Contador.jsx         # useState — componente funcional
│   ├── ContadorClase.jsx    # this.state — componente de clase
│   ├── InputControlado.jsx  # Input controlado con useState
│   ├── TarjetaUsuario.jsx   # Componente presentacional
│   └── PerfilUsuario.jsx    # Componente contenedor
│
├── tabla/                   # Demo final: tabla de productos
│   ├── datos.js             # Array de productos mock
│   ├── SearchBar.jsx        # Filtros (presentacional)
│   ├── ProductRow.jsx       # Fila de tabla (presentacional)
│   ├── ProductTable.jsx     # Tabla (presentacional)
│   └── ProductList.jsx      # Contenedor principal (state aquí)
│
└── sections/                # Cada sección de la guía
    ├── SeccionDOM.jsx
    ├── SeccionComponentes.jsx
    ├── SeccionProps.jsx
    ├── SeccionEventos.jsx
    ├── SeccionState.jsx
    ├── SeccionTipos.jsx
    └── SeccionTabla.jsx
```

---

## Conceptos cubiertos

- JSX y sus reglas (un solo elemento raíz, expresiones entre `{ }`)
- Componentes funcionales y componentes de clase
- Props — paso de datos, flujo unidireccional, solo lectura
- Eventos — `onClick`, `onChange`, `onSubmit`, objeto `e`
- `useState` — declaración, actualización, re-renderizado
- Inputs controlados
- Lifting state up — el state vive en el ancestro común
- Estado derivado — calcular en vez de almacenar
- Componentes presentacionales vs contenedor

---

## Ejercicios sugeridos

1. Agrega un cuarto producto a `src/tabla/datos.js` y verifica que aparece sin tocar los demás componentes.
2. Crea un componente `Boton` reutilizable que reciba `texto` y `onClick` como props.
3. Agrega un filtro por categoría a `ProductList` — necesitarás un nuevo `useState`.
4. Convierte `ContadorClase` a componente funcional sin cambiar su comportamiento.

---

## Siguiente rama

```bash
git checkout 02-router
```

Aprenderás a dividir la app en páginas con React Router v6.

---

*Rama: `01-intro` | Repositorio: React Progresivo*
