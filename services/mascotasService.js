// Importamos las herramientas para leer y escribir archivos
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

// Obtenemos la carpeta actual del archivo
const carpetaActual = fileURLToPath(import.meta.url);
const carpetaMadre = path.dirname(carpetaActual);

// Ruta completa hacia el archivo JSON donde guardamos las mascotas
const archivoMascotas = path.join(carpetaMadre, "../data/lista.json");

// Funcion para leer el archivo JSON y obtener las mascotas
const leerArchivo = async () => {
    try {
        const contenido = await fs.readFile(archivoMascotas, "utf-8");
        return JSON.parse(contenido);
    } catch (error) {
        // Si el archivo no existe o esta vacio, devolvemos un array vacio
        return [];
    }
};

// Funcion para guardar las mascotas en el archivo JSON
const guardarArchivo = async (datos) => {
    await fs.writeFile(archivoMascotas, JSON.stringify(datos, null, 2));
};

// Obtener todas las mascotas
export const obtenerTodas = async () => {
    return await leerArchivo();
};

// Obtener una mascota por su nombre
export const obtenerPorNombre = async (nombre) => {
    const mascotas = await leerArchivo();
    return mascotas.filter(m => m.nombreMascota.toLowerCase() === nombre.toLowerCase());
};

// Obtener todas las mascotas de un dueño por su RUT
export const obtenerPorRut = async (rut) => {
    const mascotas = await leerArchivo();
    return mascotas.filter(m => m.rutDueño === rut);
};

// Agregar una mascota nueva
export const agregar = async (nombreMascota, rutDueño) => {
    const mascotas = await leerArchivo();

    // Calculamos el siguiente ID disponible
    let nuevoId = 1;
    if (mascotas.length > 0) {
        nuevoId = Math.max(...mascotas.map(m => m.id)) + 1;
    }

    const nuevaMascota = { id: nuevoId, nombreMascota, rutDueño };
    mascotas.push(nuevaMascota);

    await guardarArchivo(mascotas);
    return nuevaMascota;
};

// Eliminar una mascota por su nombre
export const eliminarPorNombre = async (nombre) => {
    const mascotas = await leerArchivo();
    const mascotasFiltradas = mascotas.filter(m => m.nombreMascota.toLowerCase() !== nombre.toLowerCase());
    const cantidadEliminadas = mascotas.length - mascotasFiltradas.length;

    if (cantidadEliminadas > 0) {
        await guardarArchivo(mascotasFiltradas);
    }

    return cantidadEliminadas;
};

// Eliminar todas las mascotas de un dueño por su RUT
export const eliminarPorRut = async (rut) => {
    const mascotas = await leerArchivo();
    const mascotasFiltradas = mascotas.filter(m => m.rutDueño !== rut);
    const cantidadEliminadas = mascotas.length - mascotasFiltradas.length;

    if (cantidadEliminadas > 0) {
        await guardarArchivo(mascotasFiltradas);
    }

    return cantidadEliminadas;
};
