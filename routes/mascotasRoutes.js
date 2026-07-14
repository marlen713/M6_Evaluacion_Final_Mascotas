// Importamos express y el servicio de mascotas
import express from "express";
import * as mascotasService from "../services/mascotasService.js";

// Creamos un router (un grupo de rutas)
const router = express.Router();

// GET /mascotas - Obtener todas las mascotas
// Tambien soporta: GET /mascotas?nombre=Luna o GET /mascotas?rut=26514937-5
router.get("/", async (req, res, next) => {
    try {
        const { nombre, rut } = req.query;

        // Si envian el parametro nombre, buscamos por nombre
        if (nombre) {
            const resultado = await mascotasService.obtenerPorNombre(nombre);
            if (resultado.length === 0) {
                return res.status(404).json({ error: "No se encontraron mascotas con ese nombre" });
            }
            return res.json(resultado);
        }

        // Si envian el parametro rut, buscamos por RUT del dueño
        if (rut) {
            const resultado = await mascotasService.obtenerPorRut(rut);
            if (resultado.length === 0) {
                return res.status(404).json({ error: "No se encontraron mascotas para ese RUT" });
            }
            return res.json(resultado);
        }

        // Si no envian ningun parametro, devolvemos todas las mascotas
        const todas = await mascotasService.obtenerTodas();
        res.json(todas);
    } catch (error) {
        next(error);
    }
});

// POST /mascotas - Agregar una mascota nueva
router.post("/", async (req, res, next) => {
    try {
        const { nombreMascota, rutDueño } = req.body;

        // Verificamos que envien los datos necesarios
        if (!nombreMascota || !rutDueño) {
            return res.status(400).json({ error: "Se requieren nombreMascota y rutDueño" });
        }

        const nuevaMascota = await mascotasService.agregar(nombreMascota, rutDueño);
        res.status(201).json(nuevaMascota);
    } catch (error) {
        next(error);
    }
});

// DELETE /mascotas - Eliminar mascotas
// Soporta: DELETE /mascotas?nombre=Luna o DELETE /mascotas?rut=26514937-5
router.delete("/", async (req, res, next) => {
    try {
        const { nombre, rut } = req.query;

        // Si envian el parametro nombre, eliminamos por nombre
        if (nombre) {
            const eliminadas = await mascotasService.eliminarPorNombre(nombre);
            if (eliminadas === 0) {
                return res.status(404).json({ error: "No se encontraron mascotas con ese nombre" });
            }
            return res.json({ mensaje: `${eliminadas} mascota(s) eliminada(s)` });
        }

        // Si envian el parametro rut, eliminamos todas las de ese RUT
        if (rut) {
            const eliminadas = await mascotasService.eliminarPorRut(rut);
            if (eliminadas === 0) {
                return res.status(404).json({ error: "No se encontraron mascotas para ese RUT" });
            }
            return res.json({ mensaje: `${eliminadas} mascota(s) eliminada(s)` });
        }

        // Si no envian ningun parametro, devolvemos error
        res.status(400).json({ error: "Se requiere un parametro nombre o rut" });
    } catch (error) {
        next(error);
    }
});

export default router;
