const express = require('express')
const route = express.Router()
const adminController = require('../controller/adminController')

route.get('/', adminController.buscarAdmin)
route.post('/', adminController.cadastrarAdmin)
route.post('/login', adminController.loginAdmin)
route.put('/', adminController.atualizarAdmin)
route.delete('/:id', adminController.deletarAdmin)

module.exports = route