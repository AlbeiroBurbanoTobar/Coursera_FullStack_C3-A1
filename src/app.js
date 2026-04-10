const express = require("express");
const morgan = require("morgan");
const mongoose = require("mongoose");
const Bicicleta = require("./models/bicicleta-memory");
const indexRouter = require("./routes/index");
const apiRouter = require("./routes/api");

const app = express();

app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Bicicletas cercanas al centro de Bogota.
Bicicleta.create(1, "Roja", "Urbana", [4.6111, -74.0824]);
Bicicleta.create(2, "Azul", "Montana", [4.6079, -74.0799]);

app.use("/", indexRouter);
app.use("/api", apiRouter);

app.get("/health", (req, res) => {
  res.json({ ok: true, message: "Servidor funcionando correctamente" });
});

async function connectMongo() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    return;
  }
  try {
    await mongoose.connect(uri);
    // eslint-disable-next-line no-console
    console.log("MongoDB conectado");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error al conectar MongoDB:", error.message);
  }
}

connectMongo();

module.exports = app;
