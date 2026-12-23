const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync ('estoque.db');

db.exec(`
    CREATE TABLE IF NOT EXISTS fornecedores (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    nome        TEXT NOT NULL,
    cnpj        TEXT NOT NULL UNIQUE,
    endereco    TEXT NOT NULL, 
    telefone    TEXT NOT NULL,
    email       TEXT NOT NULL,
    contato     TEXT NOT NULL
    )
`);

db.exec( `
    CREATE TABLE IF NOT EXISTS produtos (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    nome            TEXT NOT NULL,
    codigo_barras   TEXT UNIQUE,
    descricao       TEXT NOT NULL,
    quantidade      INTEGER NOT NULL,
    categoria       TEXT NOT NULL,
    validade        TEXT,
    preco           REAL
    )
`);

db.exec(`
    CREATE TABLE IF NOT EXISTS produtos_fornecedores (
    produto_id INTEGER NOT NULL REFERENCES produtos(id) ON DELETE CASCADE,
    fornecedor_id INTEGER NOT NULL REFERENCES fornecedores(id) ON DELETE CASCADE,
    UNIQUE (produto_id, fornecedor_id)
    )
`);

module.exports = db;
