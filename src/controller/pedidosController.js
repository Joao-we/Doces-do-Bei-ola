const pool = require('../config/db')

async function buscarPedidos(req,res) {
    try {
        const [buscar] = await pool.execute('SELECT * FROM pedidos')

        res.json(buscar)
    } catch (e) {
        console.error('Erro de conexão com o banco', e)

        res.json({erro: 'Erro ao conectar com o banco'}).status(500)
    }
}


async function cadastrarPedidos(req,res) {
    try {
        const nome = (req.body.nome || '').trim()
        const email = (req.body.email || '').trim()
        const suges = (req.body.suges || '').trim()
        
        if (!nome || !email || !suges){
            return res.status(400).json({erro: 'Todos os campos devem ser prenchidos seu burro'})
        }

        await pool.execute('INSERT INTO pedidos (nome, email, suges) VALUES (?,?,?)', [nome,email,suges])

        res.json({sucesso: 'Pedido cadastrado com sucesso'})
        
    } catch (e) {
        console.error('Erro de conexão com o banco', e)

        return res.status(500).json({erro: 'Erro ao conectar com o banco'})
    }
}


async function atualizarPedidos(req,res) {
    try {
        const id = req.params.id.trim()
        const nome = (req.body.nome || '').trim()
        const email = (req.body.email || '').trim()
        const suges = (req.body.suges || '').trim()
        
        if (!nome || !email || !suges){
            return res.status(404).json({erro: 'Todos os campos devem ser prenchidos'})
        }

        const [resultado] = await pool.execute('UPDATE pedidos SET nome=?,email=?,suges=? WHERE id=?', [nome, email, suges, id])

        if (resultado.affectedRows === 0){
            return res.status(500).json({erro: 'Erro ao atualizar o pedido'})
        }

        return res.json({sucesso: 'Pedido atualizado com sucesso'})
    } catch (e) {
        console.error('Erro de conexão com o banco', e)

        return res.status(500).json({erro: 'Erro ao conectar com o banco'})
    }
}


async function deletarPedidos(req,res) {
    try {
        const id = req.params.id

        const [resultado] = await pool.execute('DELETE FROM pedidos WHERE id = ?', [id])

        if(resultado.affectedRows === 0){
            res.status(404).json({erro: 'Erro ao remover pedido'})
        }
        res.json({sucesso: 'Pedido removido'})
    } catch (e) {
        console.error('Erro de conexão com o banco', e)

        res.status(500).json({erro: 'Erro ao conectar com o banco'})
    }
}

module.exports = {
    buscarPedidos,
    cadastrarPedidos,
    atualizarPedidos,
    deletarPedidos
}