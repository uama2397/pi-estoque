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

module.exports = db;
