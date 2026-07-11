const express = require('express');
const app = express();
app.use(express.json());
app.post('/log', (req, res) => {
    console.log("Central recibió:", req.body);
    res.status(200).send("Confirmado");
});
app.listen(4000, () => console.log('Servicio Secundario activo'));