// La URL base de nuestra API
const API_URL = "/mascotas";

// Referencia al div donde mostramos los resultados
const resultado = document.getElementById("resultado");

// Funcion para mostrar los resultados en pantalla
const mostrarResultado = (datos) => {
    // Si es un array vacio, mostramos mensaje
    if (Array.isArray(datos) && datos.length === 0) {
        resultado.innerHTML = "<p>No se encontraron resultados</p>";
        return;
    }

    // Si es un array con datos, los mostramos como tarjetas en dos columnas
    if (Array.isArray(datos)) {
        const contador = `<p class="contador">Se encontraron ${datos.length} mascota(s)</p>`;
        const tarjetas = datos.map(m =>
            `<div class="tarjeta">
                <div class="nombre">${m.nombreMascota}</div>
                <div class="dato">RUT dueño: ${m.rutDueño}</div>
                <div class="id">ID: ${m.id}</div>
            </div>`
        ).join("");
        resultado.innerHTML = contador + `<div class="lista-mascotas">${tarjetas}</div>`;
        return;
    }

    // Si es un solo objeto (como respuesta de exito), lo mostramos
    resultado.innerHTML = `<pre>${JSON.stringify(datos, null, 2)}</pre>`;
};

// Funcion para mostrar errores en pantalla
const mostrarError = (error) => {
    const mensaje = error.response?.data?.error || error.message;
    resultado.innerHTML = `<p class="error">Error: ${mensaje}</p>`;
};

// ==============================
// BOTON: Ver todas las mascotas
// ==============================
document.getElementById("btnVerTodas").addEventListener("click", async () => {
    try {
        const respuesta = await axios.get(API_URL);
        mostrarResultado(respuesta.data);
    } catch (error) {
        mostrarError(error);
    }
});

// ==============================
// FORMULARIO: Agregar mascota
// ==============================
document.getElementById("formAgregar").addEventListener("submit", async (evento) => {
    evento.preventDefault();
    try {
        const nombreMascota = document.getElementById("nombreMascota").value;
        const rutDueño = document.getElementById("rutDueño").value;

        const respuesta = await axios.post(API_URL, { nombreMascota, rutDueño });
        mostrarResultado([respuesta.data]);
        evento.target.reset();
    } catch (error) {
        mostrarError(error);
    }
});

// ==============================
// FORMULARIO: Buscar por nombre
// ==============================
document.getElementById("formBuscarNombre").addEventListener("submit", async (evento) => {
    evento.preventDefault();
    try {
        const nombre = document.getElementById("buscarNombre").value;
        const respuesta = await axios.get(`${API_URL}?nombre=${encodeURIComponent(nombre)}`);
        mostrarResultado(respuesta.data);
        evento.target.reset();
    } catch (error) {
        mostrarError(error);
    }
});

// ==============================
// FORMULARIO: Buscar por RUT
// ==============================
document.getElementById("formBuscarRut").addEventListener("submit", async (evento) => {
    evento.preventDefault();
    try {
        const rut = document.getElementById("buscarRut").value;
        const respuesta = await axios.get(`${API_URL}?rut=${encodeURIComponent(rut)}`);
        mostrarResultado(respuesta.data);
        evento.target.reset();
    } catch (error) {
        mostrarError(error);
    }
});

// ==============================
// FORMULARIO: Eliminar por nombre
// ==============================
document.getElementById("formEliminarNombre").addEventListener("submit", async (evento) => {
    evento.preventDefault();
    try {
        const nombre = document.getElementById("eliminarNombre").value;
        const respuesta = await axios.delete(`${API_URL}?nombre=${encodeURIComponent(nombre)}`);
        mostrarResultado(respuesta.data);
        evento.target.reset();
    } catch (error) {
        mostrarError(error);
    }
});

// ==============================
// FORMULARIO: Eliminar por RUT
// ==============================
document.getElementById("formEliminarRut").addEventListener("submit", async (evento) => {
    evento.preventDefault();
    try {
        const rut = document.getElementById("eliminarRut").value;
        const respuesta = await axios.delete(`${API_URL}?rut=${encodeURIComponent(rut)}`);
        mostrarResultado(respuesta.data);
        evento.target.reset();
    } catch (error) {
        mostrarError(error);
    }
});
