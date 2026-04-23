import { useState, createContext, useContext } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useLang } from '../context/LangContext'

// ── UserContext local al demo ────────────────────────────────────
const UserContext = createContext(null)
function useUser() { return useContext(UserContext) }

const MINI_USER = { nombre: 'María', rol: 'admin' }

// ── Helper: etiqueta de color para los árboles ───────────────────
function Tag({ children, color }) {
  return (
    <span style={{
      display: 'inline-block',
      fontSize: '0.7rem',
      fontWeight: 600,
      padding: '0.05rem 0.4rem',
      borderRadius: 4,
      background: color + '22',
      color,
      border: `1px solid ${color}44`,
      marginLeft: '0.375rem',
      whiteSpace: 'nowrap',
    }}>
      {children}
    </span>
  )
}

// ── Mini app: Prop Drilling ───────────────────────────────────────
function PDNav({ user, theme, lang }) {
  const bg = theme === 'dark' ? '#0f172a' : '#2563eb'
  return (
    <nav style={{ background: bg, color: 'white', padding: '0.625rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <strong style={{ fontSize: '0.9rem' }}>{lang === 'es' ? 'Mi App' : 'My App'}</strong>
      <div style={{ marginLeft: 'auto', width: 30, height: 30, borderRadius: '50%', background: 'rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0 }}>
        {user.nombre[0]}
      </div>
    </nav>
  )
}

// ⚠️ Recibe user, theme, lang pero no los usa directamente — solo los pasa
function PDContent({ user, theme, lang }) {
  const bg = theme === 'dark' ? '#0f172a' : '#f1f5f9'
  return (
    <div style={{ padding: '1rem', background: bg }}>
      <PDWelcome user={user} theme={theme} lang={lang} />
    </div>
  )
}

function PDWelcome({ user, theme, lang }) {
  const surface = theme === 'dark' ? '#1e293b' : 'white'
  const textColor = theme === 'dark' ? '#e2e8f0' : '#1e293b'
  const subColor = theme === 'dark' ? '#94a3b8' : '#64748b'
  return (
    <div style={{ background: surface, borderRadius: 8, padding: '0.875rem 1rem', color: textColor }}>
      <p style={{ fontWeight: 600 }}>{lang === 'es' ? `¡Hola, ${user.nombre}!` : `Hello, ${user.nombre}!`}</p>
      <p style={{ fontSize: '0.85rem', color: subColor, marginTop: '0.2rem' }}>
        {lang === 'es' ? `Rol: ${user.rol}` : `Role: ${user.rol}`}
      </p>
    </div>
  )
}

function PDApp({ theme, lang }) {
  const borderColor = theme === 'dark' ? '#334155' : '#e2e8f0'
  return (
    <div style={{ borderRadius: 8, overflow: 'hidden', border: `1px solid ${borderColor}` }}>
      <PDNav user={MINI_USER} theme={theme} lang={lang} />
      <PDContent user={MINI_USER} theme={theme} lang={lang} />
    </div>
  )
}

// ── Mini app: Context ─────────────────────────────────────────────
function CTNav() {
  const { theme } = useTheme()
  const { lang } = useLang()
  const user = useUser()
  const bg = theme === 'dark' ? '#0f172a' : '#2563eb'
  return (
    <nav style={{ background: bg, color: 'white', padding: '0.625rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <strong style={{ fontSize: '0.9rem' }}>{lang === 'es' ? 'Mi App' : 'My App'}</strong>
      <div style={{ marginLeft: 'auto', width: 30, height: 30, borderRadius: '50%', background: 'rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0 }}>
        {user.nombre[0]}
      </div>
    </nav>
  )
}

// ✅ Sin props — sus hijos leen directamente del contexto
function CTContent() {
  const { theme } = useTheme()
  const bg = theme === 'dark' ? '#0f172a' : '#f1f5f9'
  return (
    <div style={{ padding: '1rem', background: bg }}>
      <CTWelcome />
    </div>
  )
}

function CTWelcome() {
  const { theme } = useTheme()
  const { lang } = useLang()
  const user = useUser()
  const surface = theme === 'dark' ? '#1e293b' : 'white'
  const textColor = theme === 'dark' ? '#e2e8f0' : '#1e293b'
  const subColor = theme === 'dark' ? '#94a3b8' : '#64748b'
  return (
    <div style={{ background: surface, borderRadius: 8, padding: '0.875rem 1rem', color: textColor }}>
      <p style={{ fontWeight: 600 }}>{lang === 'es' ? `¡Hola, ${user.nombre}!` : `Hello, ${user.nombre}!`}</p>
      <p style={{ fontSize: '0.85rem', color: subColor, marginTop: '0.2rem' }}>
        {lang === 'es' ? `Rol: ${user.rol}` : `Role: ${user.rol}`}
      </p>
    </div>
  )
}

function CTApp() {
  const { theme } = useTheme()
  const borderColor = theme === 'dark' ? '#334155' : '#e2e8f0'
  return (
    <div style={{ borderRadius: 8, overflow: 'hidden', border: `1px solid ${borderColor}` }}>
      <CTNav />
      <CTContent />
    </div>
  )
}

// ── Árbol: prop drilling ──────────────────────────────────────────
function PropDrillingTree({ theme, lang }) {
  return (
    <div className="arbol">
      <div className="arbol-nodo">
        <span className="nombre">App</span>
        <Tag color="#2563eb">state</Tag>
        <span style={{ fontSize: '0.78rem', color: 'var(--gris)', marginLeft: '0.5rem' }}>
          theme="{theme}", lang="{lang}"
        </span>
      </div>
      <div style={{ paddingLeft: '1.5rem' }}>
        <div className="arbol-nodo">
          <span className="nombre">Nav</span>
          <Tag color="#16a34a">usa theme, lang</Tag>
          <Tag color="#f59e0b">pasa user ↓</Tag>
        </div>
        <div style={{ paddingLeft: '1.5rem' }}>
          <div className="arbol-nodo">
            <span className="nombre">Avatar</span>
            <Tag color="#16a34a">usa user</Tag>
          </div>
        </div>
        <div className="arbol-nodo" style={{ marginTop: '0.5rem' }}>
          <span className="nombre">Content</span>
          <Tag color="#dc2626">pasa todo sin usar nada</Tag>
        </div>
        <div style={{ paddingLeft: '1.5rem' }}>
          <div className="arbol-nodo">
            <span className="nombre">Welcome</span>
            <Tag color="#16a34a">usa user, theme, lang</Tag>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Árbol: context ────────────────────────────────────────────────
function ContextTree() {
  const Ctx = ({ children, color, bg }) => (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      background: bg,
      color,
      border: `1px solid ${color}66`,
      borderRadius: 4,
      padding: '0.05rem 0.5rem',
      fontWeight: 700,
      fontSize: '0.8rem',
    }}>
      {children}
    </span>
  )
  return (
    <div className="arbol">
      <div className="arbol-nodo">
        <Ctx color="#92400e" bg="#fef3c7">ThemeContext.Provider</Ctx>
      </div>
      <div style={{ paddingLeft: '1.5rem' }}>
        <div className="arbol-nodo">
          <Ctx color="#14532d" bg="#f0fdf4">LangContext.Provider</Ctx>
        </div>
        <div style={{ paddingLeft: '1.5rem' }}>
          <div className="arbol-nodo">
            <Ctx color="#581c87" bg="#faf5ff">UserContext.Provider</Ctx>
          </div>
          <div style={{ paddingLeft: '1.5rem' }}>
            <div className="arbol-nodo">
              <span className="nombre">App</span>
            </div>
            <div style={{ paddingLeft: '1.5rem' }}>
              <div className="arbol-nodo">
                <span className="nombre">Nav</span>
                <Tag color="#92400e">useTheme()</Tag>
                <Tag color="#14532d">useLang()</Tag>
                <Tag color="#581c87">useUser()</Tag>
              </div>
              <div style={{ paddingLeft: '1.5rem' }}>
                <div className="arbol-nodo">
                  <span className="nombre">Avatar</span>
                  <Tag color="#581c87">useUser()</Tag>
                </div>
              </div>
              <div className="arbol-nodo" style={{ marginTop: '0.5rem' }}>
                <span className="nombre">Content</span>
                <span style={{ fontSize: '0.78rem', color: 'var(--gris)', marginLeft: '0.5rem' }}>sin props ✓</span>
              </div>
              <div style={{ paddingLeft: '1.5rem' }}>
                <div className="arbol-nodo">
                  <span className="nombre">Welcome</span>
                  <Tag color="#92400e">useTheme()</Tag>
                  <Tag color="#14532d">useLang()</Tag>
                  <Tag color="#581c87">useUser()</Tag>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Página ────────────────────────────────────────────────────────
export default function Contexto() {
  const [pdTheme, setPDTheme] = useState('light')
  const [pdLang, setPDLang] = useState('es')

  const { theme: ctTheme, toggle: toggleTheme } = useTheme()
  const { lang: ctLang, toggle: toggleLang } = useLang()

  return (
    <div className="page">
      <div>
        <h1 className="seccion-titulo">React Context API</h1>
        <p className="seccion-subtitulo">Prop drilling vs. Context — comparación interactiva</p>
      </div>

      {/* ── Prop Drilling ── */}
      <section className="page-section">
        <div className="section-label">El problema — Prop drilling</div>
        <div className="callout warn">
          <code>Content</code> recibe <code>user</code>, <code>theme</code> y <code>lang</code> pero no los usa — solo los pasa a <code>Welcome</code>. Componente contaminado.
        </div>
        <div className="demo">
          <div className="demo-label">Demo</div>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <button
              className="btn secundario"
              onClick={() => setPDTheme(t => t === 'light' ? 'dark' : 'light')}
            >
              {pdTheme === 'light' ? '🌙 Modo oscuro' : '☀️ Modo claro'}
            </button>
            <button
              className="btn secundario"
              onClick={() => setPDLang(l => l === 'es' ? 'en' : 'es')}
            >
              {pdLang === 'es' ? '🇺🇸 English' : '🇬🇹 Español'}
            </button>
          </div>
          <PDApp theme={pdTheme} lang={pdLang} />
          <div style={{ marginTop: '1.25rem' }}>
            <div className="demo-label">Árbol de componentes</div>
            <PropDrillingTree theme={pdTheme} lang={pdLang} />
          </div>
        </div>
      </section>

      {/* ── Context ── */}
      <section className="page-section">
        <div className="section-label">La solución — Context API</div>
        <div className="callout ok">
          <code>CTContent</code> no recibe ningún prop. Sus hijos leen <code>theme</code>, <code>lang</code> y <code>user</code> directamente del contexto. Los botones del header también controlan este demo.
        </div>
        <div className="demo">
          <div className="demo-label">Demo</div>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <button className="btn secundario" onClick={toggleTheme}>
              {ctTheme === 'light' ? '🌙 Modo oscuro' : '☀️ Modo claro'}
            </button>
            <button className="btn secundario" onClick={toggleLang}>
              {ctLang === 'es' ? '🇺🇸 English' : '🇬🇹 Español'}
            </button>
          </div>
          <UserContext.Provider value={MINI_USER}>
            <CTApp />
          </UserContext.Provider>
          <div style={{ marginTop: '1.25rem' }}>
            <div className="demo-label">Árbol de componentes</div>
            <ContextTree />
          </div>
        </div>
      </section>
    </div>
  )
}
