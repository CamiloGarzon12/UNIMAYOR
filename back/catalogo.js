const express = require("express");
const router = express.Router();
const db = require("./BASEDEDATOS/conexionBaseDeDatos");
router.get("/", (req, res) => {
    db.query("SELECT * FROM Catalogo", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

router.post("/", (req, res) => {
    const { nombre_catalogo, descripcion_catalogo, fecha_actualizacion } = req.body;

    db.query(
        "INSERT INTO Catalogo (nombre_catalogo, descripcion_catalogo, fecha_actualizacion) VALUES (?, ?, ?)",
        [nombre_catalogo, descripcion_catalogo, fecha_actualizacion],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ mensaje: "Catálogo creado" });
        }
    );
});

module.exports = router;