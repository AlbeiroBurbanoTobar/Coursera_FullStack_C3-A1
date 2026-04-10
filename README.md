# Proyecto 1 - Desarrollo del lado servidor (NodeJS, Express y MongoDB)

Autor: Albeiro B.

Este proyecto corresponde al primer trabajo practico del curso de Desarrollo del lado servidor.

## Objetivo del proyecto

- Crear un proyecto con Node.js.
- Configurar dependencias con npm.
- Implementar una aplicacion web con Express.
- Exponer endpoints de API para pruebas en Postman.
- Preparar el proyecto para versionamiento en GitHub.

## Requisitos cumplidos

- Mensaje de bienvenida a Express en la ruta principal.
- Mapa centrado en Bogota.
- Marcadores de ubicacion de bicicletas en el mapa.
- Dos bicicletas cargadas en memoria, cercanas al centro del mapa.
- Modelo de bicicleta para MongoDB (Mongoose).
- Endpoints API para CRUD de bicicletas en memoria.
- Script npm `devstart` debajo de `start` usando nodemon.

## Requisitos del Modulo 1 y donde verlos en el codigo

- Crear un proyecto de Node.js:
  - `package.json` y `server.js`.
- Resguardar el proyecto con Git en repositorio remoto (GitHub):
  - Comandos en la seccion `Vincular con repositorio GitHub` de este README.
- Configurar librerias con NPM:
  - Dependencias en `package.json` (`express`, `mongoose`, `morgan`, `nodemon`).
- Aplicar conceptos basicos de programacion web y Express:
  - Configuracion de app en `src/app.js`.
  - Rutas web en `src/routes/index.js`.
  - Rutas API en `src/routes/api.js`.
- Archivo README (solo texto):
  - Este archivo `README.md`.
- Mensaje de bienvenida a Express:
  - `<h1>Welcome to Express</h1>` en `src/routes/index.js`.
- Servidor visible correctamente:
  - Arranque en `server.js`.
  - Verificacion en endpoint `GET /health` definido en `src/app.js`.
- Mapa centrado en una ciudad:
  - Centro en Bogota `const mapCenter = [4.60971, -74.08175]` en `src/routes/index.js`.
- Marcadores indicando ubicacion:
  - `L.marker(...)` en `src/routes/index.js`.
- Script npm `devstart` debajo de `start` usando nodemon:
  - Scripts en `package.json`.
- Par de bicicletas en coleccion en memoria, cercanas al centro:
  - Carga inicial con `Bicicleta.create(...)` en `src/app.js`.
  - Coleccion y clase en `src/models/bicicleta-memory.js`.
- Coleccion/modelo de bicicleta:
  - Esquema Mongoose en `src/models/bicicleta.js`.
- Endpoints de API funcionando con Postman:
  - Endpoints en `src/routes/api.js`.
  - Lista de endpoints en la seccion `Endpoints para Postman` de este README.

## Estructura principal

- `server.js`: arranque del servidor.
- `src/app.js`: configuracion de Express, rutas y conexion opcional a MongoDB.
- `src/models/bicicleta-memory.js`: clase y coleccion en memoria.
- `src/models/bicicleta.js`: modelo Mongoose.
- `src/routes/index.js`: pagina principal con mapa y marcadores.
- `src/routes/api.js`: endpoints para Postman.

## Instalacion

1. Instalar dependencias:
   npm install
2. Ejecutar en modo normal:
   npm start
3. Ejecutar en modo desarrollo:
   npm run devstart

## Endpoints para Postman

- `GET /api/bicicletas`
- `GET /api/bicicletas/:codigo`
- `POST /api/bicicletas`
- `PUT /api/bicicletas/:codigo`
- `DELETE /api/bicicletas/:codigo`
- `GET /api/bicicletas-db` (requiere `MONGO_URI` configurada)

## Ejemplo body JSON para POST/PUT

{
  "codigo": 3,
  "color": "Verde",
  "modelo": "Plegable",
  "lat": 4.6104,
  "lng": -74.0830
}

## Vincular con repositorio GitHub

Si aun no tienes remoto configurado, ejecuta:

git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
git branch -M main
git add .
git commit -m "Primer proyecto NodeJS Express MongoDB"
git push -u origin main
