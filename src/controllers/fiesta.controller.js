const { agregarFiesta, actualizarFiesta, deleteFiesta, listarFiestas } = require('../models/fiesta.model');

const crearFiesta = async (req, res) => {
    const { cliente, tiempo_de_arriendo, estado_devolucion_enano } = req.body
    await agregarFiesta(cliente, tiempo_de_arriendo, estado_devolucion_enano)
    res.send("Se ha agregado la fiesta a la base de datos")
};

const eliminarFiesta = async (req, res) => {
    const { id } = req.params
    await deleteFiesta(id)
    res.send("Fiesta eliminada de la base de datos")
};

const editarFiesta = async (req, res) => {
    const { id } = req.params
    const { cliente, tiempo_de_arriendo, estado_devolucion_enano } = req.body
    await actualizarFiesta(id, cliente, tiempo_de_arriendo, estado_devolucion_enano)
    res.send("Fiesta actualizada con éxito")
};

const obtenerFiestas = async (req, res) => {
    const fiesta = await listarFiestas()
    res.json(fiesta)
};

module.exports = { crearFiesta, eliminarFiesta, editarFiesta, obtenerFiestas };