import { useState } from 'react'
import Tarjeta from '../components/Tarjeta'
import TarjetaUsuario from '../components/TarjetaUsuario'

const ROLES = ['Estudiante', 'Instructor', 'Auxiliar', 'Coordinador']

export default function SeccionPropsEditor() {
  const [titulo, setTitulo]         = useState('Laptop Gaming')
  const [precio, setPrecio]         = useState(4500)
  const [disponible, setDisponible] = useState(true)

  const [nombre, setNombre] = useState('Ana García')
  const [email, setEmail]   = useState('ana@uvg.edu.gt')
  const [rol, setRol]       = useState('Estudiante')

  return (
    <div className="page">

      <section className="page-section">
        <h2 className="section-label">&lt;Tarjeta /&gt; — edita las props y el componente se actualiza</h2>
        <div className="editor">
          <div className="editor-controles">
            <label className="campo">
              <span className="campo-nombre">titulo</span>
              <input className="input" value={titulo} onChange={e => setTitulo(e.target.value)} />
            </label>
            <label className="campo">
              <span className="campo-nombre">precio</span>
              <input className="input" type="number" min="0" value={precio}
                onChange={e => setPrecio(Number(e.target.value))} />
            </label>
            <label className="campo campo-checkbox">
              <input type="checkbox" checked={disponible}
                onChange={e => setDisponible(e.target.checked)} />
              <span className="campo-nombre">disponible</span>
            </label>
          </div>
          <div className="editor-preview">
            <Tarjeta titulo={titulo} precio={precio} disponible={disponible} />
          </div>
        </div>
      </section>

      <section className="page-section">
        <h2 className="section-label">&lt;TarjetaUsuario /&gt; — edita las props</h2>
        <div className="editor">
          <div className="editor-controles">
            <label className="campo">
              <span className="campo-nombre">nombre</span>
              <input className="input" value={nombre} onChange={e => setNombre(e.target.value)} />
            </label>
            <label className="campo">
              <span className="campo-nombre">email</span>
              <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} />
            </label>
            <label className="campo">
              <span className="campo-nombre">rol</span>
              <select className="input" value={rol} onChange={e => setRol(e.target.value)}>
                {ROLES.map(r => <option key={r}>{r}</option>)}
              </select>
            </label>
          </div>
          <div className="editor-preview">
            <TarjetaUsuario nombre={nombre} email={email} rol={rol} />
          </div>
        </div>
      </section>

    </div>
  )
}
