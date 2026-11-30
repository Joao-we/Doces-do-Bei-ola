const pool = require('./src/config/db')

async function testarConexao() {
    try {
        const [resultado] = await pool.query(
            'SELECT DATABASE() AS banco, NOW() AS horario'
        )

        console.log('Conexão realizada!')
        console.log(resultado[0])

    } catch (erro) {
        console.log('Erro na conexão:', erro.message)

    } finally {
        await pool.end()
    }
}

testarConexao()