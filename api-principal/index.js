const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

app.post('/pedidos', async (req, res) => {
    console.log("Pedido recibido en restaurante:", req.body);
    try {
        await axios.post('http://secundario:4000/log', req.body, { timeout: 1000 });
        res.status(201).send({ status: "Pedido procesado y enviado a central" });
    } catch (e) {
        res.status(200).send({ status: "Pedido local guardado (modo offline)" });
    }
});
app.listen(3000, () => console.log('API Principal activa'));