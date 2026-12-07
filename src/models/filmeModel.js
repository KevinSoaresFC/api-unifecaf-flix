const conexao = require('../config/database');


const selectAllFilmes = async function () {
  const sql = 'SELECT * FROM tbl_filme';
  const [rows] = await conexao.query(sql);
  return rows;
};


const selectByIdFilme = async function (id) {
  const sql = 'SELECT * FROM tbl_filme WHERE id = ?';
  const [rows] = await conexao.query(sql, [id]);
  return rows[0];
};


const selectFilterFilme = async function (nome) {
  const sql = 'SELECT * FROM tbl_filme WHERE nome LIKE ? OR sinopse LIKE ?';
  const termo = `%${nome}%`;
  const [rows] = await conexao.query(sql, [termo, termo]);
  return rows;
};

module.exports = {
  selectAllFilmes,
  selectByIdFilme,
  selectFilterFilme,
};