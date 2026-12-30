
import { useCarrito } from '../context/CarritoContext'
import { useProductos } from '../context/ProductosContext'

function Productos() {
  const {
    carrito,
    agregarAlCarrito,
    cambiarCantidad
  } = useCarrito()

  const { productos } = useProductos()

  return (
    <section className="productos">
      <p className="etiqueta">NUESTRA SELECCIÓN</p>

      <h2>PREPÁRATE PARA EL CAMINO</h2>

      <div className="tarjetas">
        {productos.map((producto) => {
          const productoEnCarrito = carrito.find(
            (item) => item.id === producto.id
          )

          const cantidad = productoEnCarrito
            ? productoEnCarrito.cantidad
            : 0

          return (
            <article className="tarjeta" key={producto.id}>

              {producto.imagen && (
                <img
                  src={producto.imagen}
                  alt={producto.nombre}
                />
              )}

              <h3>{producto.nombre}</h3>

              <p>
                {producto.descripcion || producto.categoria}
              </p>

              <h4>
                ${producto.precio.toLocaleString('es-CO')}
              </h4>

              <p>Disponibles: {producto.stock}</p>

              {cantidad === 0 ? (

                <button
                  className="boton-comprar"
                  onClick={() => agregarAlCarrito(producto)}
                  disabled={producto.stock <= 0}
                >
                  {producto.stock > 0
                    ? 'AGREGAR PRODUCTO'
                    : 'AGOTADO'}
                </button>

              ) : (

                <>
                  <div className="controles-cantidad">

                    <button
                      onClick={() =>
                        cambiarCantidad(producto.id, cantidad - 1)
                      }
                    >
                      −
                    </button>

                    <strong>{cantidad}</strong>

                    <button
                      onClick={() => agregarAlCarrito(producto)}
                      disabled={producto.stock <= 0}
                    >
                      +
                    </button>

                  </div>

                  <p>
                    {cantidad} unidad(es) en tu carrito
                  </p>
                </>

              )}

            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Productos
