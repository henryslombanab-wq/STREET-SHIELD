
import { useState } from 'react'
import { useProductos } from '../context/ProductosContext'

function Administracion() {
    const {
        productos,
        agregarProducto,
        eliminarProducto,
        actualizarProducto
    } = useProductos()

    const [nombre, setNombre] = useState('')
    const [categoria, setCategoria] = useState('Cascos')
    const [precio, setPrecio] = useState('')
    const [stock, setStock] = useState('')
    const [imagen, setImagen] = useState('')
    const [editandoId, setEditandoId] = useState(null)
    const [guardando, setGuardando] = useState(false)

    const limpiarFormulario = () => {
        setNombre('')
        setCategoria('Cascos')
        setPrecio('')
        setStock('')
        setImagen('')
        setEditandoId(null)
    }

    const registrarProducto = async (e) => {
        e.preventDefault()
        setGuardando(true)

        const producto = {
            nombre,
            categoria,
            descripcion: `Producto de la categoría ${categoria}.`,
            precio: Number(precio),
            stock: Number(stock),
            imagen
        }

        try {
            if (editandoId !== null) {
                await actualizarProducto({
                    ...producto,
                    id: editandoId
                })
                alert('¡Producto actualizado en MySQL!')
            } else {
                await agregarProducto(producto)
                alert('¡Producto registrado en MySQL!')
            }

            limpiarFormulario()
        } catch (error) {
            alert(error.message)
        } finally {
            setGuardando(false)
        }
    }

    const editarProducto = (producto) => {
        setEditandoId(producto.id)
        setNombre(producto.nombre)
        setCategoria(producto.categoria)
        setPrecio(String(producto.precio))
        setStock(String(producto.stock))
        setImagen(producto.imagen || '')

        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const confirmarEliminacion = async (id) => {
        const confirmar = window.confirm(
            '¿Estás seguro de eliminar este producto?'
        )

        if (!confirmar) return

        try {
            await eliminarProducto(id)

            if (editandoId === id) {
                limpiarFormulario()
            }

            alert('¡Producto eliminado de MySQL!')
        } catch (error) {
            alert(error.message)
        }
    }

    return (
        <section className="productos">
            <p className="etiqueta">PANEL DE CONTROL</p>

            <h2>ADMINISTRACIÓN</h2>

            <p className="descripcion">
                Gestiona los productos y el inventario de STREET SHIELD.
            </p>

            <div className="tarjeta">
                <h3>
                    {editandoId !== null
                        ? 'EDITAR PRODUCTO'
                        : 'REGISTRAR NUEVO PRODUCTO'}
                </h3>

                <form onSubmit={registrarProducto}>
                    <label>Nombre del producto</label>
                    <input
                        type="text"
                        value={nombre}
                        onChange={e => setNombre(e.target.value)}
                        placeholder="Ej: Casco integral"
                        required
                    />

                    <label>Categoría</label>
                    <select
                        value={categoria}
                        onChange={e => setCategoria(e.target.value)}
                    >
                        <option>Cascos</option>
                        <option>Chaquetas</option>
                        <option>Protecciones</option>
                        <option>Guantes</option>
                    </select>

                    <label>Precio (COP)</label>
                    <input
                        type="number"
                        min="1"
                        value={precio}
                        onChange={e => setPrecio(e.target.value)}
                        required
                    />

                    <label>Cantidad disponible</label>
                    <input
                        type="number"
                        min="0"
                        value={stock}
                        onChange={e => setStock(e.target.value)}
                        required
                    />

                    <label>URL de la imagen</label>
                    <input
                        type="url"
                        value={imagen}
                        onChange={e => setImagen(e.target.value)}
                        placeholder="https://..."
                    />

                    <button
                        type="submit"
                        className="boton-comprar"
                        disabled={guardando}
                    >
                        {guardando
                            ? 'GUARDANDO...'
                            : editandoId !== null
                                ? 'GUARDAR CAMBIOS'
                                : 'REGISTRAR PRODUCTO'}
                    </button>

                    {editandoId !== null && (
                        <button
                            type="button"
                            className="boton-comprar"
                            onClick={limpiarFormulario}
                        >
                            CANCELAR EDICIÓN
                        </button>
                    )}
                </form>
            </div>

            <h3>PRODUCTOS REGISTRADOS: {productos.length}</h3>

            <div className="tarjetas">
                {productos.map(producto => (
                    <article className="tarjeta" key={producto.id}>
                        {producto.imagen && (
                            <img
                                src={producto.imagen}
                                alt={producto.nombre}
                            />
                        )}

                        <h3>{producto.nombre}</h3>
                        <p>Categoría: {producto.categoria}</p>
                        <p>
                            Precio: ${producto.precio.toLocaleString('es-CO')}
                        </p>
                        <p>Inventario: {producto.stock} unidades</p>

                        <button
                            className="boton-comprar"
                            onClick={() => editarProducto(producto)}
                        >
                            EDITAR PRODUCTO
                        </button>

                        <button
                            className="boton-comprar"
                            onClick={() => confirmarEliminacion(producto.id)}
                        >
                            ELIMINAR PRODUCTO
                        </button>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Administracion
