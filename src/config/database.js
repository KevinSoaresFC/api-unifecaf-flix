const mysql = require('mysql2/promise');
require('dotenv').config();

// Cria a conexão com o banco de dados MySQL
const conexao = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

module.exports = conexao;