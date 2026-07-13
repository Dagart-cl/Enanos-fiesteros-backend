require('dotenv').config();
const { Pool } = require('pg');
const bcryptjs = require('bcryptjs');
const jwt = require("jsonwebtoken");

const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    allowExitOnIdle: true
});

const verificarToken = async (req, res, next) => {
    try {
        const Authorization = req.header("Authorization")
        if (!Authorization) throw { status: 401, message: "Token requerido" }
        const token = Authorization.split("Bearer ")[1]
        const payload = jwt.verify(token, process.env.JWT_SECRET)
        req.email = payload.email
        next()
    } catch (error) {
        res.status(error.status || 401).send(error)
    }
};

const registrarEnano = async (enano) => {
    let { email, password } = enano
    const passwordEncriptada = bcryptjs.hashSync(password, 10)
    password = passwordEncriptada
    const values = [email, passwordEncriptada]
    const consulta = "INSERT INTO enano values (DEFAULT, $1, $2)"
    await pool.query(consulta, values)
};

const verificarEnano = async (email, password) => {
    const values = [email]
    const consulta = "SELECT * FROM enano WHERE email = $1"
    const { rows, rowCount } = await pool.query(consulta, values)
    if (!rowCount) throw { status: 401, message: "Email o contraseña incorrecta" }

    const [enano] = rows
    const { password: passwordEncriptada } = enano
    const passwordEsCorrecta = bcryptjs.compareSync(password, passwordEncriptada)
    if (!passwordEsCorrecta) throw { status: 401, message: "Email o contraseña incorrecta" }
};

const catalogoEnanos = async () => {
    const consulta = "SELECT * FROM enano"
    const { rows } = await pool.query(consulta)
    return rows
};

const agregarFiesta = async (cliente, tiempo_de_arriendo, estado_devolucion) => {
    const consulta = "INSERT INTO fiesta values (DEFAULT, $1, $2, $3)"
    const values = [cliente, tiempo_de_arriendo, estado_devolucion]
    const result = await pool.query(consulta, values)

};

const actualizarFiesta = async (id_enano, cliente, tiempo_de_arriendo, estado_devolucion_enano) => {
    const consulta = `
        UPDATE fiesta 
        SET cliente = COALESCE($2, cliente), 
            tiempo_de_arriendo = COALESCE($3, tiempo_de_arriendo), 
            estado_devolucion_enano = COALESCE($4, estado_devolucion_enano) 
        WHERE id = $1
    `
    const values = [id_enano, cliente, tiempo_de_arriendo, estado_devolucion_enano]
    const { rowCount } = await pool.query(consulta, values)
    if (!rowCount) throw { status: 404, message: "No se encontró ningúna fiesta con este ID" }
};

const deleteFiesta = async (id) => {
    const consulta = "DELETE FROM fiesta WHERE id = $1"
    const values = [id]
    const { rowCount } = await pool.query(consulta, values)
    if (!rowCount) throw { status: 404, message: "No se encontró ningúna fiesta con este ID" }
};

const listarFiestas = async () => {
    const consulta = "SELECT * FROM fiesta"
    const { rows } = await pool.query(consulta)
    return rows
};

module.exports = { verificarToken, registrarEnano, verificarEnano, catalogoEnanos, agregarFiesta, actualizarFiesta, deleteFiesta, listarFiestas }