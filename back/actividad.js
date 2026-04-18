const express = require("express");
const router = express.Router();
const db = require("./BASEDEDATOS/conexionBaseDeDatos");

// GET
router.get("/", (req, res) => {
    const query = `
        SELECT a.*, ar.nombre_area
        FROM Actividad a
        JOIN Area ar ON a.id_area = ar.id_area
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// POST
router.post("/", (req, res) => {
    const { nombre_actividad, fecha_actividad, localizacion_actividad, puntos_actividad, id_area } = req.body;

    const query = `
        INSERT INTO Actividad 
        (nombre_actividad, fecha_actividad, localizacion_actividad, puntos_actividad, id_area)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(query, [nombre_actividad, fecha_actividad, localizacion_actividad, puntos_actividad, id_area],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ mensaje: "Actividad creada" });
        });
});

// DELETE
router.delete("/:id", (req, res) => {
    db.query("DELETE FROM Actividad WHERE id_actividad = ?", [req.params.id],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ mensaje: "Actividad eliminada" });
        });
});

module.exports = router;