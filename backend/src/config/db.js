
const mysql = require('mysql2/promise')
require('dotenv').config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    allowPublicKeyRetrieval: true
})

async function probarConexion() {
    try {
        const conexion = await db.getConnection()
        console.log('¡STREET SHIELD CONECTADO A MYSQL!')
        conexion.release()
    } catch (error) {
        console.log('ERROR AL CONECTAR CON MYSQL:', error.message)
    }
}

probarConexion()

module.exports = db
