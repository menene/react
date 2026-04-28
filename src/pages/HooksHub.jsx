import { Link } from 'react-router-dom'

const HOOKS = [
  {
    hook: 'useState',
    path: '/hooks/use-state',
    icon: '🔢',
    desc: 'Estado local en componentes funcionales. Numeros, textos, booleanos, objetos.',
    nivel: 'Basico',
  },
  {
    hook: 'useEffect',
    path: '/hooks/use-effect',
    icon: '⚡',
    desc: 'Efectos secundarios: timers, fetch de datos, suscripciones al DOM y cleanup.',
    nivel: 'Basico',
  },
  {
    hook: 'useRef',
    path: '/hooks/use-ref',
    icon: '📌',
    desc: 'Referencias al DOM y valores mutables que no provocan re-renders.',
    nivel: 'Basico',
  },
  {
    hook: 'useContext',
    path: '/hooks/use-context',
    icon: '🌐',
    desc: 'Consume contexto global sin prop drilling. Patron con custom hook incluido.',
    nivel: 'Intermedio',
  },
  {
    hook: 'useReducer',
    path: '/hooks/use-reducer',
    icon: '🔄',
    desc: 'Estado complejo con multiples transiciones. Alternativa a useState para logica avanzada.',
    nivel: 'Intermedio',
  },
  {
    hook: 'useMemo',
    path: '/hooks/use-memo',
    icon: '🧠',
    desc: 'Memoriza resultados de calculos costosos. Solo recalcula cuando cambian las dependencias.',
    nivel: 'Avanzado',
  },
  {
    hook: 'useCallback',
    path: '/hooks/use-callback',
    icon: '🔁',
    desc: 'Memoriza funciones para evitar re-renders innecesarios en hijos con React.memo.',
    nivel: 'Avanzado',
  },
  {
    hook: 'Custom Hooks',
    path: '/hooks/custom',
    icon: '🧩',
    desc: 'Extrae logica reutilizable en tus propios hooks: useDebounce, useLocalStorage, useToggle y mas.',
    nivel: 'Avanzado',
  },
]

const NIVEL_COLOR = {
  Basico: { bg: 'var(--verde-claro)', color: 'var(--verde)', border: 'none' },
  Intermedio: { bg: 'var(--azul-claro)', color: 'var(--azul)', border: 'none' },
  Avanzado: { bg: 'var(--amarillo-claro)', color: '#92400e', border: 'none' },
}

export default function HooksHub() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)',
        borderRadius: 'var(--radio)',
        padding: '2.5rem',
        color: 'white',
      }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '0.5rem' }}>
          React Hooks
        </h1>
        <p style={{ opacity: 0.85, marginBottom: 0, fontSize: '1rem' }}>
          Los hooks mas comunes en accion — demos interactivos y codigo explicado.
        </p>
      </div>

      {/* Grid de hooks */}
      <div>
        <h2 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--gris)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Hooks disponibles
        </h2>
        <div className="grid-2">
          {HOOKS.map(({ hook, path, icon, desc, nivel }) => (
            <Link key={hook} to={path} className="quick-card" style={{ alignItems: 'flex-start' }}>
              <div className="quick-icon">{icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                  <span style={{ fontWeight: '700', fontFamily: 'var(--fuente-mono)', fontSize: '0.95rem' }}>
                    {hook}
                  </span>
                  <span style={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    padding: '0.15rem 0.5rem',
                    borderRadius: 999,
                    background: NIVEL_COLOR[nivel].bg,
                    color: NIVEL_COLOR[nivel].color,
                  }}>
                    {nivel}
                  </span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--gris)', lineHeight: 1.5 }}>{desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Reglas */}
      <div>
        <h2 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--gris)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Reglas de los hooks
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="callout error">
            <strong>Solo en el nivel superior</strong> — No llames hooks dentro de condicionales, loops o funciones anidadas.
          </div>
          <div className="callout error">
            <strong>Solo en componentes React o custom hooks</strong> — No en funciones JS normales.
          </div>
          <div className="callout ok">
            <strong>Nombres con "use"</strong> — Por convencion, todos los hooks (incluyendo los tuyos) empiezan con <code>use</code>.
          </div>
        </div>
      </div>

    </div>
  )
}
