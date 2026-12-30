
import { createContext, useContext, useState, useEffect } from 'react'
import { useProductos } from './ProductosContext'

const CarritoContext = createContext()

export function CarritoProvider({ children }) {
  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem('streetShieldCarrito')
    return guardado ? JSON.parse(guardado) : []
  })

  const { productos, actualizarProducto } = useProductos()

  useEffect(() => {
    localStorage.setItem('streetShieldCarrito', JSON.stringify(carrito))
  }, [carrito])

  const agregarAlCarrito = (producto) => {
    const productoActual = productos.find(item => item.id === producto.id)

    if (!productoActual || productoActual.stock <= 0) {
      alert('¡Producto agotado!')
      return
    }

    const existe = carrito.find(item => item.id === producto.id)

    if (existe) {
      setCarrito(carrito.map(item =>
        item.id === producto.id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      ))
    } else {
      setCarrito([...carrito, { ...productoActual, cantidad: 1 }])
    }

    actualizarProducto({
      ...productoActual,
      stock: productoActual.stock - 1
    })
  }

  const eliminarDelCarrito = (id) => {
    const item = carrito.find(producto => producto.id === id)
    const producto = productos.find(p => p.id === id)

    if (item && producto) {
      actualizarProducto({
        ...producto,
        stock: producto.stock + item.cantidad
      })
    }

    setCarrito(carrito.filter(item => item.id !== id))
  }

  const cambiarCantidad = (id, cantidad) => {
    const item = carrito.find(p => p.id === id)
    const producto = productos.find(p => p.id === id)

    if (!item || !producto || cantidad < 0) return

    const stockDisponible = producto.stock + item.cantidad

    if (cantidad > stockDisponible) {
      alert('No hay suficientes unidades disponibles.')
      return
    }

    if (cantidad === 0) {
      actualizarProducto({
        ...producto,
        stock: stockDisponible
      })

      setCarrito(carrito.filter(item => item.id !== id))
      return
    }

    actualizarProducto({
      ...producto,
      stock: stockDisponible - cantidad
    })

    setCarrito(carrito.map(item =>
      item.id === id ? { ...item, cantidad } : item
    ))
  }

  const vaciarCarrito = () => {
    carrito.forEach(item => {
      const producto = productos.find(p => p.id === item.id)

      if (producto) {
        actualizarProducto({
          ...producto,
          stock: producto.stock + item.cantidad
        })
      }
    })

    setCarrito([])
  }

  // LIMPIAR DESPUÉS DE UNA COMPRA CONFIRMADA
  const finalizarCarrito = () => {
    setCarrito([])
  }

  return (
    <CarritoContext.Provider value={{
      carrito,
      agregarAlCarrito,
      eliminarDelCarrito,
      cambiarCantidad,
      vaciarCarrito,
      finalizarCarrito
    }}>
      {children}
    </CarritoContext.Provider>
  )
}

export function useCarrito() {
  return useContext(CarritoContext)
}
