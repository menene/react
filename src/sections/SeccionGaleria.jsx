import Tarjeta from '../components/Tarjeta'
import TarjetaUsuario from '../components/TarjetaUsuario'
import Contador from '../components/Contador'
import { PRODUCTOS } from '../tabla/datos'

const USUARIOS = [
  { id: 1, nombre: 'Ana García',   email: 'ana@uvg.edu.gt',    rol: 'Estudiante' },
  { id: 2, nombre: 'Carlos López', email: 'carlos@uvg.edu.gt', rol: 'Instructor' },
  { id: 3, nombre: 'María Pérez',  email: 'maria@uvg.edu.gt',  rol: 'Estudiante' },
  { id: 4, nombre: 'Luis Ramírez', email: 'luis@uvg.edu.gt',   rol: 'Auxiliar' },
]

export default function SeccionGaleria() {
  return (
    <div className="page">

      <section className="page-section">
        <h2 className="section-label">&lt;Tarjeta /&gt; — 8 instancias, mismo componente</h2>
        <div className="grid-3">
          {PRODUCTOS.map(p => (
            <Tarjeta key={p.id} titulo={p.nombre} precio={p.precio} disponible={p.enStock} />
          ))}
        </div>
      </section>

      <section className="page-section">
        <h2 className="section-label">&lt;TarjetaUsuario /&gt; — 4 instancias, mismo componente</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
          {USUARIOS.map(u => (
            <TarjetaUsuario key={u.id} nombre={u.nombre} email={u.email} rol={u.rol} />
          ))}
        </div>
      </section>

      <section className="page-section">
        <h2 className="section-label">&lt;Contador /&gt; — 3 instancias, state independiente por cada una</h2>
        <div className="grid-3">
          {[{ inicio: 0, label: 'desde 0' }, { inicio: 10, label: 'desde 10' }, { inicio: -5, label: 'desde -5' }].map(({ inicio, label }) => (
            <div key={inicio} className="demo">
              <div className="demo-label">{label}</div>
              <Contador inicio={inicio} />
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}
