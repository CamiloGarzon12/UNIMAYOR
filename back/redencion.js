const express = require("express");
const router = express.Router();
const db = require("./BASEDEDATOS/conexionBaseDeDatos");

router.post("/", (req, res) => {
    const { id_estudiante, id_producto, puntos_usados, fecha_redencion, estado_redencion } = req.body;

    db.query("SELECT puntos_acumulados FROM Estudiante WHERE id_estudiante = ?", [id_estudiante],
        (err, result) => {
            if (err) return res.status(500).json(err);

            if (result[0].puntos_acumulados < puntos_usados) {
                return res.status(400).json({ error: "Saldo insuficiente" });
            }

            db.query(
                `INSERT INTO Redencion 
                (fecha_redencion, puntos_usados, estado_redencion, id_estudiante, id_producto)
                VALUES (?, ?, ?, ?, ?)`,
                [fecha_redencion, puntos_usados, estado_redencion, id_estudiante, id_producto],
                (err) => {
                    if (err) return res.status(500).json(err);

                    db.query(
                        "UPDATE Estudiante SET puntos_acumulados = puntos_acumulados - ? WHERE id_estudiante = ?",
                        [puntos_usados, id_estudiante]
                    );

                    db.query(
                        "UPDATE Producto SET stock_producto = stock_producto - 1 WHERE id_producto = ?",
                        [id_producto]
                    );

                    res.json({ mensaje: "Redención exitosa" });
                }
            );
        });
});

module.exports = router;