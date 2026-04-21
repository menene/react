// Componente presentacional — no sabe de dónde vienen los datos
// ni qué pasa con ellos. Solo notifica al padre mediante props-función.
function SearchBar({ busqueda, soloEnStock, onBusquedaChange, onSoloEnStockChange }) {
  return (
    <div className="filtros">
      <input
        className="input"
        style={{ maxWidth: '280px' }}
        type="text"
        placeholder="Buscar producto..."
        value={busqueda}
        onChange={(e) => onBusquedaChange(e.target.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={soloEnStock}
          onChange={(e) => onSoloEnStockChange(e.target.checked)}
        />
        Solo en stock
      </label>
    </div>
  )
}

export default SearchBar
