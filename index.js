// Importa Express usando ES modules
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';

// Configura Express
const app = express();

const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');

console.log(serverDistFolder);
console.log(browserDistFolder);

// Resuelve __dirname en ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Usa express.static para servir la carpeta 'public' en la ruta '/static'
app.use('/static', express.static('public'));
//app.use('/static', express.static(path.join(__dirname, 'public')));

console.log(path.join(__dirname, 'public'));

// Inicia el servidor en el puerto 3000
app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
