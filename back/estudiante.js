const express = require("express");
const router = express.Router();
const db = require("./BASEDEDATOS/conexionBaseDeDatos");

router.get("/", (req, res) => {
    db.query("SELECT * FROM Estudiante", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

router.post("/", (req, res) => {
    const { nombre_estudiante, codigo_estudiante, programa_estudiante, facultad_estudiante, correo_estudiante, tipo_participacion } = req.body;

    const query = `
        INSERT INTO Estudiante 
        (nombre_estudiante, codigo_estudiante, programa_estudiante, facultad_estudiante, correo_estudiante, tipo_participacion)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(query, [nombre_estudiante, codigo_estudiante, programa_estudiante, facultad_estudiante, correo_estudiante, tipo_participacion],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ mensaje: "Estudiante creado" });
        });
});

module.exports = router;