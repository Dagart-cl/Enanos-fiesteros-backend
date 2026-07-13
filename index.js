require('dotenv').config();
const express = require('express');
const app = express();
const helmet = require('helmet');
const cors = require('cors');
const enanoRoutes = require('./src/routes/enano.routes');
const fiestaRoutes = require('./src/routes/fiesta.routes');
const errorHandler = require('./src/middlewares/errorHandler');

app.use(express.json())

app.use(helmet({
    contentSecurityPolicy: {
        useDefaults: false,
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
    origin: process.env.CORS_ORIGIN,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use('/', enanoRoutes);
app.use('/', fiestaRoutes);

app.use((req, res) => {
    res.status(404).send("Recurso no encontrado");
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log("SERVER ON port", PORT))