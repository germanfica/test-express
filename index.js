// Importa Express
const express = require('express');
const app = express();

// Usa express.static para servir la carpeta 'public' en la ruta '/static'
app.use('/static', express.static('public'));

// Inicia el servidor en el puerto 3000
app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
