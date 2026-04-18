const express = require("express");
const router = express.Router();
const db = require("./BASEDEDATOS/conexionBaseDeDatos");

// ==========================================
// GET - Obtener todas las áreas
// ==========================================
router.get("/", (req, res) => {
    db.query("SELECT * FROM Area", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// ==========================================
// POST - Crear área
// ==========================================
router.post("/", (req, res) => {
    const { nombre_area, descripcion_area, linea_estrategica, id_usuario_responsable } = req.body;

    const query = `
        INSERT INTO Area 
        (nombre_area, descripcion_area, linea_estrategica, id_usuario_responsable)
        VALUES (?, ?, ?, ?)
    `;

    db.query(query, [nombre_area, descripcion_area, linea_estrategica, id_usuario_responsable],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ mensaje: "Área creada correctamente" });
        });
});

// ==========================================
// PUT - ACTUALIZAR área (🔥 ESTE FALTABA)
// ==========================================
router.put("/:id", (req, res) => {
    const { nombre_area, descripcion_area } = req.body;

    const query = `
        UPDATE Area 
        SET nombre_area = ?, descripcion_area = ?
        WHERE id_area = ?
    `;

    db.query(query, [nombre_area, descripcion_area, req.params.id],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ mensaje: "Área actualizada correctamente" });
        });
});

// ==========================================
// DELETE - Eliminar área
// ==========================================
router.delete("/:id", (req, res) => {
    db.query("DELETE FROM Area WHERE id_area = ?", [req.params.id],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ mensaje: "Área eliminada correctamente" });
        });
});

module.exports = router;