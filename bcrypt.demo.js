const { hashPassword, comparePassword } = require('./service/bcrypt.service')

async function principal() {
    const senha = 'senha123'
    console.log('Senha original :', senha)

    const hash = await hashPassword(senha)
    console.log("hash gerado: ", hash)

    const validar = await comparePassword("senha123", hash)
    console.log("Seha correta? Confere?: ", validar)

    const invalidar = await comparePassword("senha123", hash)
    console.log("Seha correta? Confere?: ", invalidar)
}

principal()