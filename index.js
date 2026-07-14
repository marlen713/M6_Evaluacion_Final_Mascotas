import app from "./app.js"

// Configuración de entorno
const PORT = 3000;


// Levantar nuestro servidor
app.listen(PORT, () => {
    console.log(`SErvidor iniciado en http://localhost:${PORT}`);    
});