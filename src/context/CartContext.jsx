import { createContext, useContext, useReducer, useEffect } from 'react'

export const CartContext = createContext(null)

const STORAGE_KEY = 'tienda-carrito'

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existe = state.find(i => i.id === action.producto.id)
      if (existe) return state.map(i => i.id === action.producto.id ? { ...i, qty: i.qty + 1 } : i)
      return [...state, { ...action.producto, qty: 1 }]
    }
    case 'REMOVE':
      return state.filter(i => i.id !== action.id)
    case 'SET_QTY':
      if (action.qty < 1) return state.filter(i => i.id !== action.id)
      return state.map(i => i.id === action.id ? { ...i, qty: action.qty } : i)
    case 'CLEAR':
      return []
    case 'LOAD':
      return action.items
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [])

  // useEffect: cargar carrito desde localStorage al montar
  useEffect(() => {
    try {
      const guardado = localStorage.getItem(STORAGE_KEY)
      if (guardado) dispatch({ type: 'LOAD', items: JSON.parse(guardado) })
    } catch { /* ignorar errores de parseo */ }
  }, [])

  // useEffect: persistir carrito en localStorage en cada cambio
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const total = items.reduce((acc, i) => acc + i.precio * i.qty, 0)
  const cantidad = items.reduce((acc, i) => acc + i.qty, 0)

  return (
    <CartContext.Provider value={{ items, dispatch, total, cantidad }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider')
  return ctx
}
