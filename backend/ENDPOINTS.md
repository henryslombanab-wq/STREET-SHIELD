# DOCUMENTACIÓN DE ENDPOINTS – STREET SHIELD

## 1. Descripción general

STREET SHIELD es una tienda virtual de accesorios y elementos de protección para motociclistas.

El backend está desarrollado con Node.js y Express, y utiliza MySQL para almacenar la información.

Servidor local: http://localhost:3000

## 2. Endpoints de productos

### 2.1 Consultar productos

- Método: GET
- Ruta: /api/productos
- Descripción: Consulta todos los productos registrados.
- Respuesta exitosa: Código 200.

### 2.2 Registrar producto

- Método: POST
- Ruta: /api/productos
- Descripción: Registra un nuevo producto.

Datos requeridos:

{
  "nombre": "Casco Integral",
  "descripcion": "Casco de protección",
  "precio": 250000,
  "stock": 10,
  "imagen": "",
  "categoria_id": 1
}

Respuesta exitosa: Código 201.

### 2.3 Actualizar producto

- Método: PUT
- Ruta: /api/productos/:id
- Descripción: Actualiza un producto según su identificador.
- Respuesta exitosa: Código 200.
- Si no existe: Código 404.

### 2.4 Eliminar producto

- Método: DELETE
- Ruta: /api/productos/:id
- Descripción: Elimina un producto según su identificador.
- Respuesta exitosa: Código 200.
- Si no existe: Código 404.

## 3. Endpoints de pedidos

### 3.1 Registrar pedido

- Método: POST
- Ruta: /api/pedidos
- Descripción: Registra un pedido, identifica o crea el cliente y almacena los productos.

Datos requeridos:

{
  "cliente": {
    "nombre": "Juan Pérez",
    "correo": "juan@email.com",
    "telefono": "3001234567"
  },
  "productos": [
    {
      "id": 1,
      "cantidad": 2,
      "precio": 250000
    }
  ],
  "total": 500000
}

Respuesta exitosa: Código 201.

### 3.2 Consultar pedidos

- Método: GET
- Ruta: /api/pedidos
- Descripción: Consulta los pedidos registrados junto con la información del cliente.
- Respuesta exitosa: Código 200.

## 4. Códigos de respuesta HTTP

| Código | Descripción |
|---|---|
| 200 | Solicitud realizada correctamente. |
| 201 | Registro creado correctamente. |
| 400 | Faltan datos obligatorios o hay datos inválidos. |
| 404 | Producto no encontrado. |
| 500 | Error interno del servidor. |

## 5. Tecnologías utilizadas

- Node.js
- Express
- MySQL
- JavaScript
- API REST

## 6. Conclusión

El backend de STREET SHIELD permite gestionar productos y pedidos mediante endpoints REST. La conexión con MySQL permite almacenar y consultar la información de manera estructurada.