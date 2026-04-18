const express = require("express");
const router = express.Router();
const db = require("./BASEDEDATOS/conexionBaseDeDatos");

router.get("/", (req, res) => {
    const query = `
        SELECT p.*, e.nombre_estudiante, a.nombre_actividad
        FROM Participacion p
        JOIN Estudiante e ON p.id_estudiante = e.id_estudiante
        JOIN Actividad a ON p.id_actividad = a.id_actividad
    `;

    db.query(query, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

router.post("/", (req, res) => {
    const { estado_participacion, fecha_participacion, id_actividad, id_estudiante } = req.body;

    db.query(
        "INSERT INTO Participacion (estado_participacion, fecha_participacion, id_actividad, id_estudiante) VALUES (?, ?, ?, ?)",
        [estado_participacion, fecha_participacion, id_actividad, id_estudiante],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ mensaje: "Participación registrada" });
        }
    );
});

module.exports = router;