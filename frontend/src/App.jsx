
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import Inicio from './pages/Inicio'
import Productos from './pages/Productos'
import Carrito from './pages/Carrito'
import Administracion from './pages/Administracion'

import { CarritoProvider, useCarrito } from './context/CarritoContext'
import { ProductosProvider } from './context/ProductosContext'

import './App.css'

function Navegacion() {
  const { carrito } = useCarrito()

  const cantidadTotal = carrito.reduce(
    (total, producto) => total + producto.cantidad,
    0
  )

  return (
    <header className="encabezado">
      <div className="logo">
        STREET<span>SHIELD</span>
      </div>

      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/carrito">Carrito ({cantidadTotal})</Link>
        <Link to="/administracion">Administración</Link>
      </nav>
    </header>
  )
}

function App() {
  return (
    <ProductosProvider>
      <CarritoProvider>
        <BrowserRouter>
          <div className="pagina">

            <Navegacion />

            <main>
              <Routes>
                <Route path="/" element={<Inicio />} />
                <Route path="/productos" element={<Productos />} />
                <Route path="/carrito" element={<Carrito />} />
                <Route path="/administracion" element={<Administracion />} />
              </Routes>
            </main>

            <footer>
              <p>© 2026 STREET SHIELD - Todos los derechos reservados.</p>
            </footer>

          </div>
        </BrowserRouter>
      </CarritoProvider>
    </ProductosProvider>
  )
}

export default App
