const express = require('express')
const route = express.Router()
const pedidosController = require('../controller/pedidosController')

route.get('/', pedidosController.buscarPedidos)
route.post('/', pedidosController.cadastrarPedidos)
route.delete('/:id', pedidosController.deletarPedidos)

module.exports = route