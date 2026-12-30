
const express = require('express')
const router = express.Router()
const db = require('../config/db')

// REGISTRAR UN PEDIDO
router.post('/', async (req, res) => {
    let conexion

    try {
        const { cliente, productos, total } = req.body

        if (
            !cliente ||
            !cliente.nombre ||
            !cliente.correo ||
            !Array.isArray(productos) ||
            productos.length === 0 ||
            total === undefined
        ) {
            return res.status(400).json({
                mensaje: 'Faltan datos para registrar el pedido'
            })
        }

        conexion = await db.getConnection()
        await conexion.beginTransaction()

        const [clientes] = await conexion.query(
            'SELECT id FROM clientes WHERE correo = ?',
            [cliente.correo]
        )

        let clienteId

        if (clientes.length > 0) {
            clienteId = clientes[0].id
        } else {
            const [nuevoCliente] = await conexion.query(
                `INSERT INTO clientes (nombre, correo, telefono)
                 VALUES (?, ?, ?)`,
                [cliente.nombre, cliente.correo, cliente.telefono || '']
            )

            clienteId = nuevoCliente.insertId
        }

        const [nuevoPedido] = await conexion.query(
            `INSERT INTO pedidos (cliente_id, total)
             VALUES (?, ?)`,
            [clienteId, total]
        )

        const pedidoId = nuevoPedido.insertId

        for (const producto of productos) {
            if (
                !producto.id ||
                !Number.isInteger(Number(producto.cantidad)) ||
                Number(producto.cantidad) <= 0 ||
                !Number.isFinite(Number(producto.precio)) ||
                Number(producto.precio) < 0
            ) {
                throw new Error('Los datos de un producto no son válidos')
            }

            await conexion.query(
                `INSERT INTO detalle_pedido
                 (pedido_id, producto_id, cantidad, precio)
                 VALUES (?, ?, ?, ?)`,
                [pedidoId, producto.id, producto.cantidad, producto.precio]
            )
        }

        await conexion.commit()

        res.status(201).json({
            mensaje: '¡Pedido registrado correctamente!',
            pedido_id: pedidoId
        })

    } catch (error) {
        if (conexion) await conexion.rollback()

        console.error('ERROR AL REGISTRAR PEDIDO:', error)

        res.status(500).json({
            mensaje: 'No se pudo registrar el pedido',
            detalle: error.message
        })
    } finally {
        if (conexion) conexion.release()
    }
})

// CONSULTAR TODOS LOS PEDIDOS
router.get('/', async (req, res) => {
    try {
        const [pedidos] = await db.query(`
            SELECT
                p.id,
                p.fecha,
                p.total,
                p.estado,
                c.nombre AS cliente,
                c.correo AS correo
            FROM pedidos p
            INNER JOIN clientes c ON p.cliente_id = c.id
            ORDER BY p.id DESC
        `)

        res.status(200).json({
            mensaje: 'Pedidos de STREET SHIELD',
            pedidos
        })

    } catch (error) {
        console.error('ERROR AL CONSULTAR PEDIDOS:', error)

        res.status(500).json({
            mensaje: 'No se pudieron consultar los pedidos'
        })
    }
})

module.exports = router
