import { NavLink, Outlet } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/',          label: 'Inicio',    end: true },
  { to: '/productos', label: 'Productos', end: false },
  { to: '/usuarios',  label: 'Usuarios',  end: false },
]

export default function Layout() {
  return (
    <div className="app">
      <header className="header">
        <span className="header-logo">TechStore UVG</span>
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
      </header>

      {/* Outlet renderiza el componente de la ruta hija activa */}
      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}
