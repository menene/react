import { createContext, useContext, useState } from 'react'

const LangContext = createContext(null)

const textos = {
  es: {
    inicio: 'Inicio',
    productos: 'Productos',
    usuarios: 'Usuarios',
    contexto: 'Contexto',
    logo: 'TechStore UVG',
  },
  en: {
    inicio: 'Home',
    productos: 'Products',
    usuarios: 'Users',
    contexto: 'Context',
    logo: 'TechStore UVG',
  },
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState('es')
  const toggle = () => setLang(l => l === 'es' ? 'en' : 'es')
  const t = key => textos[lang][key] ?? key

  return (
    <LangContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
