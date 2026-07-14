// Importamos los paquetes
import express from "express";
import { fileURLToPath } from "url";
import path from "path";

// Iportamos los middlewares
import logger  from "./middlewares/logger.js";
import timer from "./middlewares/timer.js";
import unknownEndpoint from "./middlewares/unknownEndpoint.js";

// Importamos rutas
import mascotasDuenosRoutes from "./routes/mascotasRoutes.js";

// Obtenemos la carpeta actual para servir archivos estaticos
const carpetaActual = fileURLToPath(import.meta.url);
const carpetaMadre = path.dirname(carpetaActual);

// Crear la aplicacion de Express
const app = express();

// Middlewares
// Middleware nativo para parsear JSON
app.use(express.json());

// Middlewares personalizados
// Middleware 1: logging basico
app.use(logger);

// Middleware 2: medicion de tiempo
app.use(timer);

// Middleware 3: servir archivos estaticos (HTML, CSS, JS del frontend)
app.use(express.static(path.join(carpetaMadre, "public")));

// Rutas
app.get("/", (req, res) => {
    res.send("API funcionando correctamente");
});

// CRUD - Montamos las rutas de mascotas en /mascotas
app.use("/mascotas", mascotasDuenosRoutes);

// Middleware 404 (Ruta no encontrada)
app.use(unknownEndpoint);

export default app;
