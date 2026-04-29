import { NavLink, Outlet } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useLang } from '../context/LangContext'

export default function Layout() {
  const { theme, toggle: toggleTheme } = useTheme()
  const { lang, toggle: toggleLang } = useLang()

  const NAV_LINKS = [
    { to: '/reducers', label: 'Reducers', end: false },
    { to: '/tareas',   label: 'Gestor de Tareas', end: false },
  ]

  return (
    <div className="app">
      <header className="header">
        <span className="header-logo">useReducer</span>
        <nav className="header-nav">
          {NAV_LINKS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `header-link ${isActive ? 'activa' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div style={{ display: 'flex', gap: '0.375rem', marginLeft: '1rem' }}>
          <button
            className="header-toggle"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Modo oscuro' : 'Modo claro'}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button
            className="header-toggle"
            onClick={toggleLang}
            title={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
        </div>
      </header>

      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}
