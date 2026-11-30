// Importa a conexão com o DB
const pool = require('../config/db')

const adminModel = require('../models/adminModel')

const seguranca = require('../utils/seguranca')

// Importa a função que faz o hash para as senhas

// FAZ A PESQUISA DOS ADMS NO BANCO
async function buscarAdmin(req, res) {
    try {
        const [busca] = await pool.execute('SELECT id, nome, cadastro FROM admins')
        
        return res.json(busca)
    } catch (e) {
        
        console.error('Erro ao conectar com o banco', e)

        return res.status(500).json({erro: 'Erro ao conectar com o banco'})

    }
}


// função para cadastrar admins
async function cadastrarAdmin(req,res) {
    try {

        // Pega todos os dados do cliente
        const nome = (req.body.nome || '')
        const cadastro = (req.body.cadastro || '')
        const senha = (req.body.senha || '')


        // Verifica se todos os dados são strings
        if(typeof nome !== 'string' || typeof cadastro !== 'string' || typeof senha !== 'string'){
            return res.status(400).json({erro: 'Os dados devem ser strings'})
        }

        // Limpa todos os espaços desnecessarios
        const nomeLimpo = nome.trim()
        const cadastroLimpo = cadastro.trim()
        const senhaLimpa = senha.trim()


        // Verifica se todos os campos estão preenchidos
        if(!nomeLimpo || !cadastroLimpo || !senhaLimpa){
            return res.status(400).json({erro: 'Todos os campos devem ser preenchidos'})
        }

    // RESPONSAVEIS POR VALIDAR O NOME

        // Regex para nome ter somente letras
        const verificarNome = /^[\p{L}\s]+$/u.test(nomeLimpo)

        // Verifica se nome e somente letras
        if (!verificarNome){
            return res.status(400).json({erro: 'Nome deve conter somente letras'})
        }
        
        if(nome.length > 30){
        return res.status(400).json({erro: 'nome deve ter no maximo 30 caracteres'})
    }

        // Verifica se a quantidade de digitos do nome esta regular
        if(nomeLimpo.length > 30 || nomeLimpo.length < 3){
            return res.status(400).json({erro: 'Campo nome deve conter no minimo 3 letras ou no maximo 30 letras'})
        }



    // RESPONSAVEIS POR VALIDAR O CADASTRO
        // regex para cadastro ter somente numeros
        const verificarCadastro = /^\d+$/.test(cadastroLimpo)

        // Verifica se o cadastro e somente numeros
        if(!verificarCadastro){
            return res.status(400).json({erro: 'cadastro deve ser somente numeros'})
        }

        // Confirma se login tem 5 digitos
        if(cadastroLimpo.length !== 5 ){
            return res.status(400).json({erro: 'Cadastro deve ter 5 digitos'})
        }

        // Verifica se existe alguem com o cadastro ja feito
        const [existeCadastro] = await pool.execute('SELECT id FROM admins WHERE cadastro = ?', [cadastroLimpo])
        if(existeCadastro.length !== 0){
            return res.status(409).json({erro: 'Ja existe usuario com esse cadastro'})
        }




    // RESPONSAVEIS PELA SENHA
        // Limita senha de 8 a 12 digitos
        if(senhaLimpa.length < 8 || senhaLimpa.length > 12){
            return res.status(400).json({erro: 'Senha deve ter 8 há 12 digitos'})
        }


        // armazena a senha com o hash
        const resultado = await seguranca.gerarHash(senhaLimpa)

        // Separa o hash do salt
        const senhaHash = resultado.hash
        const senhaSalt = resultado.salt

        // Faz o cadastro do admin no banco
        await pool.execute('INSERT INTO admins(nome,cadastro,senha_hash,senha_salt) VALUES (?,?,?,?)', [nomeLimpo, cadastroLimpo, senhaHash, senhaSalt])

        return res.json({sucesso: 'Admin cadastrado com sucesso'})

    } catch (e) {

        console.error('Erro ao conectar com o banco', e)

        return res.status(500).json({erro: 'Erro ao conectar com o banco'})

    }
}

// FUNÇÃO ONDE ATUALIZA ADMS
async function atualizarAdmin(req,res) {
    try {
        const cadastro = (req.body.cadastro || '')
        const senha = (req.body.senha || '')

        // Verifica se todos os dados são strings
        if(typeof cadastro !== 'string' || typeof senha !== 'string'){
            return res.status(400).json({erro: 'Os dados devem ser strings'})
        }

        if(!cadastro || !senha){
            return res.status(400).json({erro: 'Preencha todos os campos'})
            
        }

        // constantes armazenando e limpando os espaços desnecessários
        const cadastroLimpo = cadastro.trim()

        const senhaLimpa = senha.trim()

        
        // Faz a busca no banco
        const [buscaAdmin] = await pool.execute('SELECT id FROM admins WHERE cadastro = ?', [cadastroLimpo])

        // Checa se o usuario existes
        if (buscaAdmin.length === 0 ){
            return res.status(404).json({erro: 'usuario não encontrado'})
        }

    // RESPONSAVEIS PELA SENHA
        // Limita senha de 8 a 12 digitos
        if(senhaLimpa.length < 8 || senhaLimpa.length > 12){
            return res.status(400).json({erro: 'Senha deve ter 8 há 12 digitos'})
        }

        // armazena a senha com o hash e salt
        const resultado = await seguranca.gerarHash(senhaLimpa)

        // Separa o hash do salt para armazenar no banco
        const senhaHash = resultado.hash
        const senhaSalt = resultado.salt
        
        // Faz a atualização no banco
        const [atualizacao] = await pool.execute('UPDATE admins SET senha_hash = ?, senha_salt = ? WHERE cadastro = ?', [senhaHash,senhaSalt,cadastroLimpo])

        // Verifica se a atualização foi feita 
        if(atualizacao.affectedRows == 0){
            return res.status(500).json({erro: 'Erro ao atulizar a senha'})
        }

        return res.json({sucesso: 'Senha trocada com sucesso'})

    } catch (e) {
        
        console.error('Erro ao conectar com o banco', e)

        return res.status(500).json({erro: 'Erro ao conectar com o banco'})

    }
}


// FUNÇÃO ONDE REMOVE OS ADMINS
async function deletarAdmin(req,res) {
    try {
        // recebe o id da url
        const id = req.params.id

        // executa o delete no banco
        const [deletar] = await pool.execute('DELETE FROM admins WHERE id = ?', [id])

        // verifica se foi removido
        if(deletar.affectedRows == 0){
            return res.status(404).json({erro: 'Admins não encontrado'})
        }

        return res.json({sucesso: 'Admin removido com sucesso'})

    } catch (e) {
        
        console.error('Erro ao conectar com o banco', e)

        return res.status(500).json({erro: 'Erro ao conectar com o banco'})

    }
}



// FUNÇÃO DE LOGIN
async function loginAdmin(req, res) {
    try {
        const cadastro = (req.body.cadastro || '')
        const senha = (req.body.senha || '')

        // Verifica se os dados retornados sao strings
        if(typeof cadastro !== 'string' || typeof senha !== 'string'){
            return res.status(400).json({erro: 'Todos os dados devem seer strings'})
        }

        // limpa todos os espaços desnecessarios
        const cadastroLimpo = cadastro.trim()
        const senhaLimpa = senha.trim()
        
        // Verifica se nenhum campo e nulo
        if (!cadastroLimpo || !senhaLimpa){
            return res.status(400).json({erro: 'Todos os campos deve ser prenchidos'})
        }

        // Faz a busca do admin no banco
        const buscaAdmin = await adminModel.buscarPorCadastro(cadastroLimpo)

        if(!buscaAdmin){
            return res.status(404).json({erro: 'Usuarios não encontrado'})
        }
        // Quebra o objeto retornado da 'buscaAdmin'
        const senhaHash = buscaAdmin.senha_hash
        const senhaSalt = buscaAdmin.senha_salt
        const nome = buscaAdmin.nome

        // Verifica se as senhas são iguais
        const verificaSenha = await seguranca.verificarSenha(senhaLimpa, senhaHash, senhaSalt)

        // Verifica o retorno do 'verificaSenha'
        if (!verificaSenha){
            return res.status(400).json({erro: 'Senha incorreta'})
        }

        return res.json({sucesso: 'Login feito com sucesso'})

    } catch (e) {
                
        console.error('Erro ao conectar com o banco', e)

        return res.status(500).json({erro: 'Erro ao conectar com o banco'})

    }
}


module.exports = {
    buscarAdmin,
    cadastrarAdmin,
    atualizarAdmin,
    deletarAdmin,
    loginAdmin
}