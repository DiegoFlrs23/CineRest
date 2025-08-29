const db = require("../models");
const SeriePelicula = db.seriepeliculas;
const Op = db.Sequelize.Op;

// Crear y guardar nueva Serie/Película
exports.create = (req, res) => {
    if (!req.body.nombre || !req.body.tipo) {
        res.status(400).send({
            message: "El nombre y tipo son requeridos!"
        });
        return;
    }

    const seriepelicula = {
        nombre: req.body.nombre,
        sinopsis: req.body.sinopsis,
        actores: req.body.actores,
        duracion: req.body.duracion,
        tipo: req.body.tipo,
        categoria: req.body.categoria,
        añoLanzamiento: req.body.añoLanzamiento
    };

    SeriePelicula.create(seriepelicula)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al crear la serie/película."
            });
        });
};

// Obtener todas las Series/Películas
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    SeriePelicula.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al recuperar series/películas."
            });
        });
};

// Obtener una Serie/Película por ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    SeriePelicula.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `No se encontró la serie/película con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al recuperar serie/película con id=" + id
            });
        });
};

// Actualizar una Serie/Película por ID
exports.update = (req, res) => {
    const id = req.params.id;

    SeriePelicula.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Serie/Película actualizada correctamente."
                });
            } else {
                res.send({
                    message: `No se pudo actualizar la serie/película con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar serie/película con id=" + id
            });
        });
};

// Eliminar una Serie/Película por ID
exports.delete = (req, res) => {
    const id = req.params.id;

    SeriePelicula.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Serie/Película eliminada correctamente!"
                });
            } else {
                res.send({
                    message: `No se pudo eliminar la serie/película con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "No se pudo eliminar la serie/película con id=" + id
            });
        });
};

// Obtener por nombre (similar al findAll pero con nombre exacto)
exports.findByName = (req, res) => {
    const nombre = req.params.nombre;

    SeriePelicula.findAll({ where: { nombre: nombre } })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al recuperar series/películas por nombre."
            });
        });
};