const express = require("express");
const router = express.Router();
const db = require("./BASEDEDATOS/conexionBaseDeDatos");

router.get("/", (req, res) => {
    db.query("SELECT * FROM Usuario", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

router.post("/", (req, res) => {
    const { nombre_usuario, correo_usuario, contrasena_usuario, rol_usuario } = req.body;

    db.query(
        "INSERT INTO Usuario (nombre_usuario, correo_usuario, contrasena_usuario, rol_usuario) VALUES (?, ?, ?, ?)",
        [nombre_usuario, correo_usuario, contrasena_usuario, rol_usuario],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ mensaje: "Usuario creado" });
        }
    );
});

module.exports = router;