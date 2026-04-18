const express = require("express");
const router = express.Router();
const db = require("./BASEDEDATOS/conexionBaseDeDatos");

router.get("/", (req, res) => {
    const query = `
        SELECT h.*, e.nombre_estudiante
        FROM Historial h
        JOIN Estudiante e ON h.id_estudiante = e.id_estudiante
    `;

    db.query(query, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

module.exports = router;