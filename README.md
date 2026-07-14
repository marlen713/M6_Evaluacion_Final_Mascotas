# Registro Civil de Mascotas

## Autor/a

**Marlen** - [GitHub: @marlen713](https://github.com/marlen713)

Repositorio: https://github.com/marlen713

---

## Que es este proyecto?

Este es un sistema de registro de mascotas para el **Ministerio de las Mascotas de Chile**. Permite guardar, buscar y eliminar mascotas junto con los datos de sus dueños (nombre y RUT).

El proyecto esta hecho con **Node.js** y **Express** para el backend, y **HTML/CSS/JavaScript** con **Axios** para el frontend.

---

## Objetivos

- Crear un servicio web en Node.js que responda a peticiones GET, POST y DELETE
- Almacenar el nombre de la mascota y el RUT del dueño en un archivo JSON
- Implementar un frontend funcional que consuma y alimente al servicio web mediante Axios
- Implementar una capa de captura y manejo de errores adecuada

---

## Que problema resuelve?

El gobierno de Chile necesita un sistema para registrar las mascotas a nivel nacional. Este proyecto permite:

- **Registrar** una mascota nueva con el nombre y RUT de su dueño
- **Buscar** mascotas por nombre o por RUT del dueño
- **Eliminar** mascotas cuando sea necesario
- **Ver** todas las mascotas registradas

Las mascotas se guardan en un archivo JSON (`data/lista.json`), lo que permite persistir los datos sin necesidad de una base de datos.

---

## Estructura del proyecto

```
M6_EVAL_FINAL/
├── app.js                  # Configuracion principal de Express
├── index.js                # Punto de entrada (levanta el servidor)
├── package.json            # Dependencias y scripts
├── instrucciones.md        # Instrucciones de la evaluacion
│
├── data/
│   └── lista.json          # Archivo donde se guardan las mascotas
│
├── middlewares/
│   ├── logger.js           # Muestra en consola cada peticion
│   ├── timer.js            # Mide el tiempo de cada peticion
│   └── unknownEndpoint.js  # Maneja rutas que no existen (404)
│
├── routes/
│   └── mascotasRoutes.js   # Definicion de las rutas REST
│
├── services/
│   └── mascotasService.js  # Logica para leer y escribir mascotas
│
├── public/
│   ├── index.html          # Pagina principal del frontend
│   ├── css/
│   │   └── styles.css      # Estilos de la pagina
│   └── js/
│       └── main.js         # Logica del frontend (con Axios)
│
└── request/
    └── test.rest           # Pruebas de los endpoints
```

---

## Como levantar el proyecto

### 1. Instalar dependencias

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
npm install
```

### 2. Iniciar el servidor

```bash
npm start
```

El servidor iniciara en: **http://localhost:3000**

### 3. Ver el frontend

Abre tu navegador en: **http://localhost:3000**

Ahi veras el formulario para registrar, buscar y eliminar mascotas.

---

## Endpoints disponibles

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/mascotas` | Obtener todas las mascotas |
| GET | `/mascotas?nombre=Luna` | Buscar mascota por nombre |
| GET | `/mascotas?rut=26514937-5` | Buscar mascotas por RUT del dueño |
| POST | `/mascotas` | Agregar una mascota nueva |
| DELETE | `/mascotas?nombre=Luna` | Eliminar mascota por nombre |
| DELETE | `/mascotas?rut=26514937-5` | Eliminar todas las mascotas de un RUT |

---

## Formato de los datos

Cada mascota tiene esta estructura:

```json
{
  "id": 1,
  "nombreMascota": "Luna",
  "rutDueño": "26514937-5"
}
```

---

## Tecnologias utilizadas

- **Node.js** - Entorno de ejecucion
- **Express** - Framework para crear el servidor web
- **Axios** - Libreria para hacer peticiones HTTP desde el frontend
- **HTML/CSS/JavaScript** - Frontend
