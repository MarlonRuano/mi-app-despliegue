const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

app.get('/', (req, res) => {
res.send(`
    <div style="text-align: center; font-family: sans-serif; margin-top: 50px;">
    <h1>¡Hola! Bienvenido a mi aplicación web.</h1>
    <p>Esta es la versión 1.0. El despliegue automático está configurado.</p>
    </div>
`);
});

app.listen(port, () => {
console.log(`App ejecutándose en el puerto ${port}`);
});