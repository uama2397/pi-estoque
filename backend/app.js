const express = require('express');
const db = require('./db');

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
    res.json({ status: 'ok'});
});

app.post('/fornecedores', (req,res) => {
    const { nome, cnpj, endereco, telefone, email, contato } = req.body;

    const sql = `
    INSERT INTO fornecedores (nome, cnpj, endereco, telefone, email, contato)
    VALUES (?, ?, ?, ?, ?, ?)
    `;
      try {
    db.prepare(sql).run(nome, cnpj, endereco, telefone, email, contato);
    res.status(201).json({ mensagem: 'Fornecedor cadastrado com sucesso!' });
  } catch (erro) {
    if (erro.message.includes('UNIQUE')) {
      return res.status(409).json({ erro: 'Fornecedor com esse CNPJ já está cadastrado!' });
    }
    res.status(500).json({ erro: 'Erro interno ao cadastrar fornecedor.' });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}/`);
});