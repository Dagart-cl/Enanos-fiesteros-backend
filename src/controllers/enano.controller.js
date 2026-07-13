const jwt = require("jsonwebtoken");
const { registrarEnano, verificarEnano, catalogoEnanos } = require('../models/enano.model');

const crearEnano = async (req, res) => {
    const enano = req.body
    await registrarEnano(enano)
    res.send("Enano registrado en la base de datos con éxito")
};

const conectarEnano = async (req, res) => {
    const { email, password } = req.body
    await verificarEnano(email, password)
    const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '1 hour' })
    res.send(token)
};

const obtenerCatalogoEnanos = async (req, res) => {
    const enano = await catalogoEnanos()
    res.json(enano)
};

module.exports = { crearEnano, conectarEnano, obtenerCatalogoEnanos };