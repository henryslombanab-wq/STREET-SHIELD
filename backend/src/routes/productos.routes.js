
const express = require('express')
const router = express.Router()
const db = require('../config/db')

// CONSULTAR PRODUCTOS
router.get('/', async (req, res) => {
    try {
        const [productos] = await db.query(
            'SELECT * FROM productos ORDER BY id ASC'
        )
        res.json({
            mensaje: 'Productos de STREET SHIELD',
            productos
        })
    } catch (error) {
        console.error('ERROR GET:', error)
        res.status(500).json({ mensaje: 'Error al consultar productos' })
    }
})

// REGISTRAR PRODUCTO
router.post('/', async (req, res) => {
    try {
        const {
            nombre, descripcion, precio, stock, imagen, categoria_id
        } = req.body

        if (!nombre || precio === undefined || stock === undefined || !categoria_id) {
            return res.status(400).json({
                mensaje: 'Faltan datos obligatorios'
            })
        }

        const [resultado] = await db.query(
            `INSERT INTO productos
            (nombre, descripcion, precio, stock, imagen, categoria_id)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                nombre,
                descripcion || '',
                precio,
                stock,
                imagen || null,
                categoria_id
            ]
        )

        res.status(201).json({
            mensaje: 'Producto registrado correctamente',
            id: resultado.insertId
        })
    } catch (error) {
        console.error('ERROR POST:', error)
        res.status(500).json({
            mensaje: 'Error al registrar producto',
            detalle: error.message
        })
    }
})

// EDITAR PRODUCTO
router.put('/:id', async (req, res) => {
    try {
        const {
            nombre, descripcion, precio, stock, imagen, categoria_id
        } = req.body

        const [resultado] = await db.query(
            `UPDATE productos
            SET nombre = ?, descripcion = ?, precio = ?,
                stock = ?, imagen = ?, categoria_id = ?
            WHERE id = ?`,
            [
                nombre, descripcion || '', precio,
                stock, imagen || null, categoria_id, req.params.id
            ]
        )

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.json({ mensaje: 'Producto actualizado correctamente' })
    } catch (error) {
        console.error('ERROR PUT:', error)
        res.status(500).json({ mensaje: 'Error al actualizar producto' })
    }
})

// ELIMINAR PRODUCTO
router.delete('/:id', async (req, res) => {
    try {
        const [resultado] = await db.query(
            'DELETE FROM productos WHERE id = ?',
            [req.params.id]
        )

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.json({ mensaje: 'Producto eliminado correctamente' })
    } catch (error) {
        console.error('ERROR DELETE:', error)
        res.status(500).json({
            mensaje: 'No se pudo eliminar el producto'
        })
    }
})

module.exports = router
