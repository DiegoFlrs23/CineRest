module.exports = (sequelize, Sequelize) => {
    const SeriePelicula = sequelize.define("seriepelicula", {
        nombre: {
            type: Sequelize.STRING,
            allowNull: false
        },
        sinopsis: {
            type: Sequelize.TEXT
        },
        actores: {
            type: Sequelize.TEXT
        },
        duracion: {
            type: Sequelize.INTEGER
        },
        tipo: {
            type: Sequelize.ENUM('serie', 'pelicula'),
            allowNull: false
        },
        categoria: {
            type: Sequelize.STRING
        },
        añoLanzamiento: {
            type: Sequelize.INTEGER
        }
    });
    return SeriePelicula;
};