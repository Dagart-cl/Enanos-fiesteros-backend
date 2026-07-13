const pool = require('../config/db');

const agregarFiesta = async (cliente, tiempo_de_arriendo, estado_devolucion) => {
    const consulta = "INSERT INTO fiesta VALUES (DEFAULT, $1, $2, $3)"
    const values = [cliente, tiempo_de_arriendo, estado_devolucion]
    await pool.query(consulta, values)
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
    if (!rowCount) throw { status: 404, message: "No se encontró ninguna fiesta con este ID" }
};

const deleteFiesta = async (id) => {
    const consulta = "DELETE FROM fiesta WHERE id = $1"
    const { rowCount } = await pool.query(consulta, [id])
    if (!rowCount) throw { status: 404, message: "No se encontró ninguna fiesta con este ID" }
};

const listarFiestas = async () => {
    const consulta = "SELECT * FROM fiesta"
    const { rows } = await pool.query(consulta)
    return rows
};

module.exports = { agregarFiesta, actualizarFiesta, deleteFiesta, listarFiestas };