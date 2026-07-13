const jwt = require("jsonwebtoken");

const verificarToken = (req, res, next) => {
    try {
        const Authorization = req.header("Authorization")
        if (!Authorization) throw { status: 401, message: "Token requerido" }
        const token = Authorization.split("Bearer ")[1]
        const payload = jwt.verify(token, process.env.JWT_SECRET)
        req.email = payload.email
        next()
    } catch (error) {
        next(error)
    }
};

module.exports = verificarToken;