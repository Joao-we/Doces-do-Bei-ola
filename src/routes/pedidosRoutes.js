const express = require('express')
const route = express.Router()
const pedidosController = require('../controller/pedidosController')

route.get('/', pedidosController.buscarPedidos)
route.post('/', pedidosController.cadastrarPedidos)
route.put('/:id', pedidosController.atualizarPedidos)
route.delete('/:id', pedidosController.deletarPedidos)

module.exports = route