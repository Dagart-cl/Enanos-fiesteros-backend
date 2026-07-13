require('dotenv').config();
const express = require('express');
const app = express();
const helmet = require('helmet');
const cors = require('cors');
const jwt = require("jsonwebtoken");
const { verificarToken, registrarEnano, verificarEnano, catalogoEnanos, agregarFiesta, actualizarFiesta, deleteFiesta, listarFiestas } = require('./consultas.js');


app.use(express.json())
app.use(helmet({
    contentSecurityPolicy: { // CSP explícita, sin fusionar con defaults de helmet
        useDefaults: false,    // evita heredar style-src/font-src permisivos
        directives: {
            defaultSrc: ["'self'"],
            frameAncestors: ["'none'"],
            formAction: ["'self'"],
            styleSrc: ["'self'"],
            scriptSrc: ["'self'"]
        }
    }
}));

app.use(cors({
    origin: process.env.CORS_ORIGIN,//dominio especifico simulado
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

const { Pool } = require('pg');
const bcryptjs = require('bcryptjs');

app.post("/Enano", async (req, res) => {
    try {
        const enano = req.body
        await registrarEnano(enano)
        res.send("Enano registrado en la base de datos con éxito")
    } catch (error) {
        res.status(500).send(error)
    }
});

app.post("/conectar", async (req, res) => {

    try {
        const { email, password } = req.body
        await verificarEnano(email, password)
        const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '1 hour' })
        res.send(token)
    } catch (error) {
        console.log(error)
        res.status(error.status || 401).send(error)
    }
});

app.post("/fiesta", verificarToken, async (req, res) => {
    try {
        const { cliente, tiempo_de_arriendo, estado_devolucion_enano } = req.body
        await agregarFiesta(cliente, tiempo_de_arriendo, estado_devolucion_enano)
        res.send("Se a agregado la fiesta a la base de datos")
    } catch (error) {
        res.status(error.status || 500).send(error)
    }
});

app.delete("/fiesta/:id", verificarToken, async (req, res) => {
    try {
        const { id } = req.params
        await deleteFiesta(id)
        res.send("Fiesta eliminada de la base de datos")
    } catch (error) {
        res.status(error.status || 404).send("No se encontró ningúna fiesta con este ID")
    }
});

app.put("/fiesta/:id", verificarToken, async (req, res) => {
    try {
        const { id } = req.params
        const { cliente, tiempo_de_arriendo, estado_devolucion_enano } = req.body
        await actualizarFiesta(id, cliente, tiempo_de_arriendo, estado_devolucion_enano)
        res.send("Fiesta actualizada con éxito")
    } catch (error) {
        console.log("ERROR REAL:", error);
        res.status(error.status || 404).send("No se encontró ningúna fiesta con este ID")
    }
});

app.get("/enano", async (req, res) => {
    try {
        const enano = await catalogoEnanos()
        res.json(enano)
    } catch (error) {
        res.status(error.status || 500).send(error)
    }
});

app.get("/fiesta", async (req, res) => {
    try {
        const fiesta = await listarFiestas()
        res.json(fiesta)
    } catch (error) {
        res.status(error.status || 500).send(error)
    }
});


app.use((req, res) => {
    res.status(404).send("Recurso no encontrado");
});

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log("SERVER ON port", PORT))