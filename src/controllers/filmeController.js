const filmeModel = require('../models/filmeModel');


const getListarFilmes = async function (req, res) {
    try {
    const dadosFilmes = await filmeModel.selectAllFilmes();

    return res.status(200).json({
        status_code: 200,
        quantidade: dadosFilmes.length,
        filmes: dadosFilmes,
    });
    } catch (error) {
    console.log(error);
    return res.status(500).json({
        status_code: 500,
        message: 'Erro interno no servidor ao listar os filmes.',
    });
    }
};


const getBuscarFilmeId = async function (req, res) {
    try {
    const id = req.params.id;


    if (id == '' || id == undefined || isNaN(id) || !Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({
        status_code: 400,
        message: 'ID inválido. Informe um número inteiro positivo.',
        });
    }

    const dadosFilme = await filmeModel.selectByIdFilme(id);

    if (dadosFilme) {
        return res.status(200).json({
        status_code: 200,
        filme: dadosFilme,
        });
    } else {
        return res.status(404).json({
        status_code: 404,
        message: 'Nenhum filme encontrado com o ID informado.',
        });
    }
    } catch (error) {
    console.log(error);
    return res.status(500).json({
        status_code: 500,
        message: 'Erro interno no servidor ao buscar o filme.',
    });
    }
};


const getFiltrarFilmes = async function (req, res) {
    try {
    const nome = req.query.nome;

    // Valida se o parâmetro nome foi preenchido
    if (nome == '' || nome == undefined || nome.trim() == '') {
        return res.status(400).json({
        status_code: 400,
        message: 'O parâmetro "nome" é obrigatório na busca.',
        });
    }

    const dadosFilmes = await filmeModel.selectFilterFilme(nome.trim());

    if (dadosFilmes.length > 0) {
        return res.status(200).json({
        status_code: 200,
        quantidade: dadosFilmes.length,
        filmes: dadosFilmes,
        });
    } else {
        return res.status(404).json({
        status_code: 404,
        message: 'Nenhum filme encontrado com esse termo.',
        });
    }
    } catch (error) {
    console.log(error);
    return res.status(500).json({
        status_code: 500,
        message: 'Erro interno no servidor ao filtrar os filmes.',
    });
    }
};

module.exports = {
    getListarFilmes,
    getBuscarFilmeId,
    getFiltrarFilmes,
};