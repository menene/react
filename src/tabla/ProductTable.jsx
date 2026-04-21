import ProductRow from './ProductRow'

function ProductTable({ productos }) {
  if (productos.length === 0) {
    return (
      <p style={{ color: 'var(--gris)', textAlign: 'center', padding: '2.5rem', fontStyle: 'italic' }}>
        Sin resultados para la búsqueda.
      </p>
    )
  }

  return (
    <table className="tabla">
      <thead>
        <tr>
          <th>Producto</th>
          <th>Categoría</th>
          <th style={{ textAlign: 'right' }}>Precio</th>
          <th>Disponibilidad</th>
        </tr>
      </thead>
      <tbody>
        {productos.map(producto => (
          <ProductRow key={producto.id} producto={producto} />
        ))}
      </tbody>
    </table>
  )
}

export default ProductTable
