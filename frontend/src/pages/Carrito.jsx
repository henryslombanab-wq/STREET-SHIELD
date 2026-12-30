
import { useState } from 'react'
import { useCarrito } from '../context/CarritoContext'

function Carrito() {
  const {
    carrito,
    eliminarDelCarrito,
    cambiarCantidad,
    vaciarCarrito,
    finalizarCarrito
  } = useCarrito()

  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [telefono, setTelefono] = useState('')
  const [procesando, setProcesando] = useState(false)

  const total = carrito.reduce(
    (acumulado, producto) =>
      acumulado + Number(producto.precio) * producto.cantidad,
    0
  )

  const realizarCompra = async (e) => {
    e.preventDefault()

    if (carrito.length === 0) return

    setProcesando(true)

    try {
      const respuesta = await fetch('http://localhost:3000/api/pedidos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          cliente: {
            nombre,
            correo,
            telefono
          },
          productos: carrito.map(producto => ({
            id: producto.id,
            cantidad: producto.cantidad,
            precio: producto.precio
          })),
          total
        })
      })

      const datos = await respuesta.json()

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || 'No se pudo realizar la compra')
      }

      alert(
        `¡COMPRA EXITOSA!\nNúmero de pedido: ${datos.pedido_id}`
      )

      finalizarCarrito()
      setNombre('')
      setCorreo('')
      setTelefono('')

    } catch (error) {
      alert(error.message)
    } finally {
      setProcesando(false)
    }
  }

  return (
    <section className="productos">
      <p className="etiqueta">STREET SHIELD</p>
      <h2>MI CARRITO</h2>

      {carrito.length === 0 ? (
        <p className="descripcion">
          Tu carrito está vacío. ¡Explora nuestros productos!
        </p>
      ) : (
        <>
          <div className="tarjetas">
            {carrito.map(producto => (
              <article className="tarjeta" key={producto.id}>
                {producto.imagen && (
                  <img src={producto.imagen} alt={producto.nombre} />
                )}

                <h3>{producto.nombre}</h3>

                <p>
                  Precio: ${Number(producto.precio).toLocaleString('es-CO')}
                </p>

                <p>
                  Subtotal: ${(
                    producto.precio * producto.cantidad
                  ).toLocaleString('es-CO')}
                </p>

                <div className="controles-cantidad">
                  <button
                    type="button"
                    onClick={() =>
                      cambiarCantidad(producto.id, producto.cantidad - 1)
                    }
                  >
                    -
                  </button>

                  <span>{producto.cantidad}</span>

                  <button
                    type="button"
                    onClick={() =>
                      cambiarCantidad(producto.id, producto.cantidad + 1)
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="boton-comprar"
                  onClick={() => eliminarDelCarrito(producto.id)}
                >
                  ELIMINAR
                </button>
              </article>
            ))}
          </div>

          <h3>TOTAL: ${total.toLocaleString('es-CO')}</h3>

          <button
            type="button"
            className="boton-comprar"
            onClick={vaciarCarrito}
          >
            VACIAR CARRITO
          </button>

          <div className="tarjeta">
            <h3>DATOS PARA FINALIZAR LA COMPRA</h3>

            <form onSubmit={realizarCompra}>
              <label>Nombre completo</label>
              <input
                type="text"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                required
              />

              <label>Correo electrónico</label>
              <input
                type="email"
                value={correo}
                onChange={e => setCorreo(e.target.value)}
                required
              />

              <label>Teléfono</label>
              <input
                type="tel"
                value={telefono}
                onChange={e => setTelefono(e.target.value)}
                placeholder="Tu número de contacto"
              />

              <button
                type="submit"
                className="boton-comprar"
                disabled={procesando}
              >
                {procesando ? 'PROCESANDO...' : 'FINALIZAR COMPRA'}
              </button>
            </form>
          </div>
        </>
      )}
    </section>
  )
}

export default Carrito
