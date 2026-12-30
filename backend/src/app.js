
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()

app.use(cors())
app.use(express.json())

require('./config/db')

const productosRoutes = require('./routes/productos.routes')
const pedidosRoutes = require('./routes/pedidos.routes')

app.get('/', (req, res) => {
    res.send('¡STREET SHIELD BACKEND FUNCIONANDO!')
})

app.use('/api/productos', productosRoutes)
app.use('/api/pedidos', pedidosRoutes)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Servidor STREET SHIELD funcionando en el puerto ${PORT}`)
})

module.exports = app
