
import { createContext, useContext, useEffect, useState } from 'react'

const ProductosContext = createContext()

const API_URL = 'http://localhost:3000/api/productos'

const categorias = {
    1: 'Cascos',
    2: 'Chaquetas',
    3: 'Protecciones',
    4: 'Guantes'
}

const idsCategorias = {
    Cascos: 1,
    Chaquetas: 2,
    Protecciones: 3,
    Guantes: 4,
    Accesorios: 4
}

function convertirProducto(producto) {
    return {
        ...producto,
        precio: Number(producto.precio),
        categoria: categorias[producto.categoria_id] || 'General'
    }
}

export function ProductosProvider({ children }) {
    const [productos, setProductos] = useState([])
    const [cargando, setCargando] = useState(true)

    const cargarProductos = async () => {
        const respuesta = await fetch(API_URL)
        if (!respuesta.ok) throw new Error('Error al cargar productos')

        const datos = await respuesta.json()
        setProductos(datos.productos.map(convertirProducto))
    }

    useEffect(() => {
        cargarProductos()
            .catch(error => console.error(error))
            .finally(() => setCargando(false))
    }, [])

    const agregarProducto = async (producto) => {
        const respuesta = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                nombre: producto.nombre,
                descripcion: producto.descripcion || '',
                precio: Number(producto.precio),
                stock: Number(producto.stock),
                imagen: producto.imagen || null,
                categoria_id: idsCategorias[producto.categoria]
            })
        })

        if (!respuesta.ok) throw new Error('No se pudo registrar el producto')

        await cargarProductos()
    }

    const actualizarProducto = async (producto, datosActualizados) => {
        const id = typeof producto === 'object' ? producto.id : producto
        const datos = typeof producto === 'object' ? producto : datosActualizados

        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                nombre: datos.nombre,
                descripcion: datos.descripcion || '',
                precio: Number(datos.precio),
                stock: Number(datos.stock),
                imagen: datos.imagen || null,
                categoria_id: idsCategorias[datos.categoria] || datos.categoria_id
            })
        })

        if (!respuesta.ok) throw new Error('No se pudo actualizar el producto')

        await cargarProductos()
    }

    const eliminarProducto = async (id) => {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        })

        if (!respuesta.ok) {
            const error = await respuesta.json()
            throw new Error(error.mensaje || 'No se pudo eliminar el producto')
        }

        await cargarProductos()
    }

    return (
        <ProductosContext.Provider value={{
            productos,
            cargando,
            agregarProducto,
            actualizarProducto,
            eliminarProducto,
            cargarProductos
        }}>
            {children}
        </ProductosContext.Provider>
    )
}

export function useProductos() {
    return useContext(ProductosContext)
}
