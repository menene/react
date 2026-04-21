import { Component } from 'react'

class ContadorClase extends Component {
  constructor(props) {
    super(props)
    this.state = { conteo: this.props.inicio ?? 0 }
  }

  render() {
    return (
      <div className="contador">
        <button
          className="btn secundario"
          onClick={() => this.setState({ conteo: this.state.conteo - 1 })}
        >
          −
        </button>
        <span className="contador-valor">{this.state.conteo}</span>
        <button
          className="btn primario"
          onClick={() => this.setState({ conteo: this.state.conteo + 1 })}
        >
          +
        </button>
      </div>
    )
  }
}

export default ContadorClase
