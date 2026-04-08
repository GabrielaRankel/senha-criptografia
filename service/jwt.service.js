const jwt = require('jsonwebtoken')

const SECRET = "banana"

//gera token
function generateToken(payload){
    return jwt.sign(payload, SECRET, {expiresIn: '1h'})
}

// decodifica token JWT
function verifyToken(token){
    try{
        return jwt.verify(token,SECRET)
    }catch(err){
        console.error('Erro ao verificar o Token ') //,err)  // colocar para exibir o erro do node, eu tirei pra ficar limpo no terminal
        return null
    }
}

module.exports = {verifyToken, generateToken}