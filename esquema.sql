-- crear base de datos
CREATE DATABASE enanos_fiesteros;

--tablas

-- tabla enano

CREATE TABLE enano (
    id SERIAL PRIMARY KEY,
    email VARCHAR (100) UNIQUE NOT NULL,
    password VARCHAR (255) NOT NULL
);

--tabla fiesta

CREATE TABLE fiesta (
    id SERIAL PRIMARY KEY,
    cliente VARCHAR (50) NOT NULL,
    tiempo_de_arriendo VARCHAR (50) NOT NULL,
    estado_devolucion_enano VARCHAR (100) NOT NULL
);