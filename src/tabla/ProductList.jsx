import { useState } from 'react'
import { PRODUCTOS } from './datos'
import SearchBar from './SearchBar'
import ProductTable from './ProductTable'

// Componente contenedor: maneja el state y lo pasa a los hijos.
// Los hijos (SearchBar, ProductTable) son presentacionales.
function ProductList() {
  const [busqueda, setBusqueda] = useState('')
  const [soloEnStock, setSoloEnStock] = useState(false)

  // Estado derivado — se calcula desde el state, no se almacena
  const productosFiltrados = PRODUCTOS.filter(p => {
    const coincideBusqueda = p.nombre.toLowerCase().includes(busqueda.toLowerCase())
    const coincideStock = soloEnStock ? p.enStock : true
    return coincideBusqueda && coincideStock
  })

  return (
    <div>
      <SearchBar
        busqueda={busqueda}
        soloEnStock={soloEnStock}
        onBusquedaChange={setBusqueda}
        onSoloEnStockChange={setSoloEnStock}
      />
      <ProductTable productos={productosFiltrados} />
    </div>
  )
}

export default ProductList
