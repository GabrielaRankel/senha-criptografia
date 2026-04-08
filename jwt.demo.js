const {verifyToken, generateToken} = require('./service/jwt.service')

function principal(){
    const payload = {id: 1, nome: "john", email: "john@gmail.com"}
    console.log('Payload Original', payload)

    const token = generateToken(payload)
    console.log('Token gerado: ', token)

    const decoded = verifyToken(token)
    console.log('Token decodificado: ',decoded)

    const fakeToken = token.slice(0, -1) + "X" // simula a adulteração
    const invalido = verifyToken(fakeToken)
    console.log('Token invalido: ',invalido)
}
principal()