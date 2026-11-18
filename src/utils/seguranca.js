const {randomBytes, scrypt, timingSafeEqual} = require('node:crypto')
const {promisify} = require('node:util')

const scryptAsync = promisify(scrypt)


async function gerarHash(senha) {
    // Cria o salt 
    const salt = randomBytes(16).toString('hex')

    const hash = await scryptAsync(
    senha,
    salt,
    64,
    {
        // Controla o custo de memoria e processamento do Scrypt
        N: 2 ** 15,
        
        // Controla o tamanho do bloco de memoria do Scrypt
        r: 8,

        // controla quantas operações paralelas o Scrypt ultiliza
        p: 1,

        // Determina a memoria maxima que o Scrypt pode usar durante o processamento
        maxmem: 64 * 1024 * 1024
    }

)

    return {
        salt: salt,
        hash: hash.toString('hex')
    }
}



async function verificarSenha(senha, senha_hash, senha_salt) {
    const hashBanco = Buffer.from(senha_hash, 'hex')
    const hash = await scryptAsync(
    senha,
    senha_salt,
    64,
    {
        N: 2 ** 15,
        r: 8,
        p: 1,
        maxmem: 64 * 1024 * 1024
    }
)

    if(hash.length !== hashBanco.length){
        return false
    }

    return timingSafeEqual(
        hash,
        hashBanco
    )
}

module.exports = {
    gerarHash,
    verificarSenha
}