const express = require('express');
const db = require('./db');

const app = express();

app.use(express.json());

function validarFornecedor(dados) {
  const erros = {};
  const obrigatorios = ['nome', 'cnpj', 'endereco', 'telefone', 'email', 'contato'];

  for (const campo of obrigatorios) {
    const valor = dados[campo];
    if (!valor || String(valor).trim() === '') {
      erros[campo] = 'Campo obrigatório.';
    }
  }

  const soDigitos = (texto) => String(texto).replace(/\D/g, '');

  if (dados.cnpj && soDigitos(dados.cnpj).length !== 14) {
    erros.cnpj = 'CNPJ deve ter 14 dígitos.';
  }
  if (dados.telefone && ![10, 11].includes(soDigitos(dados.telefone).length)) {
    erros.telefone = 'Telefone deve ter DDD + 8 ou 9 dígitos.';
  }
  if (dados.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)) {
    erros.email = 'E-mail inválido.';
  }

  return erros;
}

app.get('/health', (req, res) => {
    res.json({ status: 'ok'});
});

app.post('/fornecedores', (req,res) => {
    const { nome, cnpj, endereco, telefone, email, contato } = req.body;
    const erros = validarFornecedor(req.body);
    if (Object.keys(erros).length > 0) {
        return res.status(400).json({ erros });
    }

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

app.get('/fornecedores', (req, res) => {
  const fornecedores = db.prepare('SELECT * FROM fornecedores ORDER BY nome').all();
  res.json(fornecedores);
});

app.delete('/fornecedores/:id', (req, res) => {
  const resultado = db.prepare('DELETE FROM fornecedores WHERE id = ?').run(req.params.id);

  if (resultado.changes === 0) {
    return res.status(404).json({ erro: 'Fornecedor não encontrado.' });
  }
  res.json({ mensagem: 'Fornecedor excluído com sucesso!' });
});

app.put('/fornecedores/:id', (req, res) => {
  const erros = validarFornecedor(req.body);
  if (Object.keys(erros).length > 0) {
    return res.status(400).json({ erros });
  }

  const { nome, cnpj, endereco, telefone, email, contato } = req.body;
  const sql = `
    UPDATE fornecedores
    SET nome = ?, cnpj = ?, endereco = ?, telefone = ?, email = ?, contato = ?
    WHERE id = ?
  `;

  try {
    const resultado = db.prepare(sql).run(nome, cnpj, endereco, telefone, email, contato, req.params.id);
    if (resultado.changes === 0) {
      return res.status(404).json({ erro: 'Fornecedor não encontrado.' });
    }
    res.json({ mensagem: 'Fornecedor atualizado com sucesso!' });
  } catch (erro) {
    if (erro.message.includes('UNIQUE')) {
      return res.status(409).json({ erro: 'Fornecedor com esse CNPJ já está cadastrado!' });
    }
    res.status(500).json({ erro: 'Erro interno ao atualizar fornecedor.' });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}/`);
});