# `03-context` — React Context API

> Construye sobre `02-router`. Introduce Context API para compartir estado global (tema y lenguaje) sin pasar props manualmente a través de cada nivel del árbol.

---

## Instalación y arranque

```bash
npm install
npm run dev
```

---

## Qué se añadió en esta rama

| Archivo | Qué hace |
|---------|----------|
| `context/ThemeContext.jsx` | Contexto de tema (`light` / `dark`) con `useTheme()` |
| `context/LangContext.jsx` | Contexto de idioma (`es` / `en`) con `useLang()` y función `t(key)` |
| `pages/Contexto.jsx` | Demo interactivo: prop drilling vs. Context API |

---

## Contextos disponibles

| Contexto | Hook | Valor |
|----------|------|-------|
| `ThemeContext` | `useTheme()` | `{ theme, toggle }` |
| `LangContext` | `useLang()` | `{ lang, toggle, t }` |

Ambos contextos envuelven toda la app desde `App.jsx`. El tema se aplica globalmente mediante `data-theme` en `<html>` y variables CSS.

---

## Cómo funciona el tema

```jsx
// ThemeProvider aplica el atributo en <html>
useEffect(() => {
  document.documentElement.setAttribute('data-theme', theme)
}, [theme])
```

```css
/* index.css sobreescribe las variables CSS en modo oscuro */
[data-theme="dark"] {
  --gris-claro: #1e293b;
  --borde: #334155;
  /* ... */
}
```

---

## Ruta nueva

| Path | Componente | Qué muestra |
|------|------------|-------------|
| `/contexto` | `Contexto` | Demo comparativo: prop drilling vs. Context API |

---

## Estructura del proyecto

```
src/
├── App.jsx              # Providers + BrowserRouter + árbol de rutas
├── context/
│   ├── ThemeContext.jsx  # createContext + ThemeProvider + useTheme()
│   └── LangContext.jsx   # createContext + LangProvider + useLang() + t()
├── pages/
│   ├── Layout.jsx        # Usa useTheme() y useLang() — toggles en el header
│   ├── Contexto.jsx      # Demo: prop drilling (estado local) vs. Context API
│   ├── Home.jsx
│   ├── Productos.jsx
│   ├── ProductoDetalle.jsx
│   ├── Usuarios.jsx
│   ├── UsuarioDetalle.jsx
│   └── NotFound.jsx
├── tabla/
│   └── datos.js
└── components/
```

---

## Qué explorar

1. **Header** — los botones 🌙 / ☀️ y ES / EN cambian el tema e idioma de toda la app desde cualquier página.
2. **`/contexto` — Prop Drilling** — los controles de esa sección tienen su propio `useState`. Solo afectan ese mini-demo.
3. **`/contexto` — Context** — los controles llaman a `toggle` del contexto real. Cambian igual que los del header porque comparten el mismo `Provider`.
4. **Árbol de componentes** — observa cómo `Content` aparece marcado en rojo (pasa todo sin usar nada) en prop drilling, y sin props en la versión con Context.
5. **`useTheme()` en cualquier componente** — sin importar en qué nivel del árbol esté, cualquier componente puede leer o cambiar el tema con un solo hook.

---

## Siguiente rama

```bash
git checkout 04-...
```

*Rama: `03-context` | Repositorio: React Progresivo*
