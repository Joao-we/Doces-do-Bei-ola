const {randomBytes, scrypt} = require('node:crypto')
const {promisify} = require('node:util')

const scryptAsync = promisify(scrypt)


async function gerarHash(senha) {
    const salt = randomBytes(16).toString('hex')

    const hash = await scryptAsync(
    senha,
    salt,
    64,
    {
        N: 2 ** 15,
        r: 8,
        p: 1,
        maxmem: 64 * 1024 * 1024
    }

)

    return {
        salt: salt,
        hash: hash.toString('hex')
    }
}

module.exports = gerarHash