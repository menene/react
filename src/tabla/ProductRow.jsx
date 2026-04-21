function ProductRow({ producto }) {
  return (
    <tr>
      <td>{producto.nombre}</td>
      <td style={{ color: 'var(--gris)' }}>{producto.categoria}</td>
      <td style={{ textAlign: 'right', fontWeight: '600' }}>
        Q{producto.precio.toLocaleString()}
      </td>
      <td>
        {producto.enStock
          ? <span className="badge verde">En stock</span>
          : <span className="badge rojo">Agotado</span>
        }
      </td>
    </tr>
  )
}

export default ProductRow
