const bcrypt = require('bcrypt')
const SALT_ROUNDS = 10 // não colocar número grande

// GERA O HAST SEGURO
async function hashPassword(password) {
    return await bcrypt.hash(password, SALT_ROUNDS)
}

// compara uma senha com o hash armazenado
async function comparePassword(password, hash) {
    return await bcrypt.compare(password, hash)
}

module.exports = { hashPassword, comparePassword }