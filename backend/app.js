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

function validarProduto(dados) {
    const erros = {};
    const obrigatorios = [ 'nome', 'descricao', 'categoria'];

    for (const campo of obrigatorios) {
        const valor = dados[campo];
        if (!valor || String(valor).trim() === '') {
            erros[campo] = 'Campo obrigatório.';
        }
    }
    if (!Number.isInteger(dados.quantidade) || dados.quantidade < 0) {
        erros.quantidade = 'Informe um número inteiro, zero ou maior.';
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

app.post('/produtos', (req,res) => {
    const erros = validarProduto(req.body);
    if (Object.keys(erros).length > 0) {
        return res.status(400).json({ erros });
    }

    const { nome, codigo_barras, descricao, quantidade, categoria, validade, preco } = req.body;
    const sql = `
        INSERT INTO produtos (nome, codigo_barras, descricao, quantidade, categoria, validade, preco)
        VALUES (?, ?, ?, ?, ?, ?, ?)   
    `;

    try {
        db.prepare(sql).run(nome, codigo_barras || null, descricao,quantidade, categoria, validade || null, preco || null);
        res.status(201).json({ mensagem: 'Produto cadastrado com sucesso!' });
  } catch (erro) {
    if (erro.message.includes('UNIQUE')) {
        return res.status(409).json({ erro: 'Produto com este código de barras já está cadastrado!' });
    }
    res.status(500).json({ erro: 'Erro interno ao cadastrar produto.' });
  }
});

app.get('/produtos', (req, res) => {
    const produtos = db.prepare('SELECT * FROM produtos ORDER BY nome').all();
    res.json(produtos);
});

app.delete('/produtos/:id', (req,res) => {
    const resultado = db.prepare('DELETE FROM produtos WHERE id = ?').run(req.params.id);

    if (resultado.changes === 0) {
        return res.status(404).json({ erro: 'Produto não encontrado' });
    }
    res.json({ mensagem: "Produto excluído com sucesso!" });
});

app.put('/produtos/:id', (req, res) => {
  const erros = validarProduto(req.body);
  if (Object.keys(erros).length > 0) {
    return res.status(400).json({ erros });
  }

  const { nome, codigo_barras, descricao, quantidade, categoria, validade, preco } = req.body;
  const sql = `
    UPDATE produtos
    SET nome = ?, codigo_barras = ?, descricao = ?, quantidade = ?, categoria = ?, validade = ?, preco = ?
    WHERE id = ?
  `;

  try {
    const resultado = db.prepare(sql).run(nome, codigo_barras || null, descricao, quantidade, categoria, validade || null, preco || null, req.params.id);
    if (resultado.changes === 0) {
      return res.status(404).json({ erro: 'Produto não encontrado.' });
    }
    res.json({ mensagem: 'Produto atualizado com sucesso!' });
  } catch (erro) {
    if (erro.message.includes('UNIQUE')) {
      return res.status(409).json({ erro: 'Produto com este código de barras já está cadastrado!' });
    }
    res.status(500).json({ erro: 'Erro interno ao atualizar produto.' });
  }
});

app.post('/associacoes', (req, res) => {
    const { produto_id, fornecedor_id} = req.body;
    if (!produto_id || !fornecedor_id) {
        return res.status(400).json({ erro: 'Informe o produto e o fornecedor.' });
    }

    const sql = 'INSERT INTO produtos_fornecedores (produto_id, fornecedor_id) VALUES (?, ?)';

    try {
        db.prepare(sql).run(produto_id, fornecedor_id);
        res.status(201).json({ mensagem: 'Fornecedor associado com sucesso ao produto!' });
    } catch (erro) {
        if (erro.message.includes('UNIQUE')) {
            return res.status(409).json({ erro: 'Fornecedor já está associado a este produto!' });
        }
        if (erro.message.includes('FOREIGN KEY')) {
            return res.status(404).json({ erro: 'Produto ou fornecedor não encontrado.' });        
        }
        res.status(500).json({ erro: 'Erro interno ao associar fornecedor.' });
    }
});

app.delete('/associacoes/:produto_id/:fornecedor_id', (req,res) => {
    const resultado = db.prepare('DELETE FROM produtos_fornecedores WHERE produto_id = ? AND fornecedor_id = ?').run(req.params.produto_id, req.params.fornecedor_id);

    if (resultado.changes === 0) {
        return res.status(404).json({ erro: 'Associação não encontrada' });
    }
    res.json({ mensagem: "Fornecedor desassociado com sucesso!" });
});

app.get('/produtos/:id/fornecedores', (req, res) => {
    const sql = 'SELECT id, nome, cnpj FROM produtos_fornecedores JOIN fornecedores ON id = fornecedor_id WHERE produto_id = ?';
    const fornecedores = db.prepare(sql).all(req.params.id);
    res.json(fornecedores);
});

app.get('/fornecedores/:id/produtos', (req, res) => {
    console.log(req.method, req.url, req.params.id);
    const sql = 'SELECT id, nome FROM produtos_fornecedores JOIN produtos ON id = produto_id WHERE fornecedor_id = ?';
    const produtos = db.prepare(sql).all(req.params.id);
    res.json(produtos);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}/`);
});