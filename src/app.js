const express = require('express')
const path = require('path')
const pedidosRoutes = require('./routes/pedidosRoutes')
const adminRoutes = require('./routes/adminRoutes')

const app = express()

app.use(express.json())

app.use(express.static(path.join(__dirname, '..', 'public')))

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname,'..','public', 'pages', 'index.html'))
})

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'pages', 'loginAdm.html'))
})


app.get('/painelAdmin', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'pages', 'painelAdm.html'))
})

app.get('/cadastroAdm', (req,res) =>{
    res.sendFile(path.join(__dirname, '..', 'public', 'pages', 'cadastrarAdm.html'))
})

app.get('/trocarSenha', (req,res) =>{
    res.sendFile(path.join(__dirname, '..', 'public', 'pages', 'trocarSenha.html'))
})


app.use('/pedidos', pedidosRoutes)

app.use('/admin', adminRoutes)

module.exports = app