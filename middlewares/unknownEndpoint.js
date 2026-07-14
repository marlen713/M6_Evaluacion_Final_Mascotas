
const unknownEndpoint = (req, res) => {
    console.log("Ruta encontrada", req.method, req.url);

    // Este evento se ejecuta cuando la respuesta termina
    res.status(404).json({
        error: "Ruta no encontrada",
        ruta: req.url,
        metodo: req.method,    
    });
};

export default unknownEndpoint;