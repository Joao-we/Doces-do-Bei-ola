const pool = require('../config/db')

async function buscarTodos() {
    try {
        const [busca] = await pool.execute('SELECT id, nome, cadastro FROM admins')

        return busca
    } catch (e) {
        console.error('Erro ao conectar com o banco', e)
        throw e
    }
}

async function buscarPorCadastro(cadastro) {
    try {
        const [resposta] = await pool.execute('SELECT id, nome, senha_hash, senha_salt FROM admins WHERE cadastro = ?', [cadastro])

        if(resposta.length === 0){
            return
        }

        return resposta[0]

    } catch (e) {

        console.error('Erro ao conectar com o banco', e)

        throw e

    }
    
}

module.exports = {
    buscarTodos,
    buscarPorCadastro
}