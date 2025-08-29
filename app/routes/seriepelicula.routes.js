module.exports = app => {
    const seriepeliculas = require("../controllers/seriepelicula.controller.js");
    var router = require("express").Router();

    // Crear nueva Serie/Película
    router.post("/", seriepeliculas.create);
    // Obtener todas las Series/Películas
    router.get("/", seriepeliculas.findAll);
    // Obtener una Serie/Película por ID    
    router.get("/:id", seriepeliculas.findOne);
    // Obtener Series/Películas por nombre exacto
    router.get("/nombre/:nombre", seriepeliculas.findByName);
    // Actualizar una Serie/Película por ID
    router.put("/:id", seriepeliculas.update);
    // Eliminar una Serie/Película por ID
    router.delete("/:id", seriepeliculas.delete);

    app.use("/api/seriepeliculas", router);
};