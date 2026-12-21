const express = require('express');
const db = require('./db');

const app = express();

app.get('/health', (req, res) => {
    res.json({ status: 'ok'});
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}/`);
});