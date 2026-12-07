const express = require('express');
const router = express.Router();
const filmeController = require('../controllers/filmeController');


router.get('/v1/controle-filmes/filme', filmeController.getListarFilmes);
router.get('/v1/controle-filmes/filtro/filme', filmeController.getFiltrarFilmes);
router.get('/v1/controle-filmes/filme/:id', filmeController.getBuscarFilmeId);

module.exports = router;