const pool = require('../config/db');
const bcryptjs = require('bcryptjs');

const registrarEnano = async (enano) => {
    const { email, password } = enano
    const passwordEncriptada = bcryptjs.hashSync(password, 10)
    const values = [email, passwordEncriptada]
    const consulta = "INSERT INTO enano VALUES (DEFAULT, $1, $2)"
    await pool.query(consulta, values)
};

const verificarEnano = async (email, password) => {
    const consulta = "SELECT * FROM enano WHERE email = $1"
    const { rows, rowCount } = await pool.query(consulta, [email])
    if (!rowCount) throw { status: 401, message: "Email o contraseña incorrecta" }

    const [enano] = rows
    const passwordEsCorrecta = bcryptjs.compareSync(password, enano.password)
    if (!passwordEsCorrecta) throw { status: 401, message: "Email o contraseña incorrecta" }
};

const catalogoEnanos = async () => {
    const consulta = "SELECT * FROM enano"
    const { rows } = await pool.query(consulta)
    return rows
};

module.exports = { registrarEnano, verificarEnano, catalogoEnanos };