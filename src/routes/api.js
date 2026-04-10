const express = require("express");
const Bicicleta = require("../models/bicicleta-memory");
const BicicletaModel = require("../models/bicicleta");

const router = express.Router();

router.get("/bicicletas", (req, res) => {
  res.json({ bicicletas: Bicicleta.all().map((b) => b.toJSON()) });
});

router.get("/bicicletas/:codigo", (req, res) => {
  const bici = Bicicleta.findByCode(req.params.codigo);
  if (!bici) {
    return res.status(404).json({ error: "Bicicleta no encontrada" });
  }
  return res.json({ bicicleta: bici.toJSON() });
});

router.post("/bicicletas", (req, res) => {
  const { codigo, color, modelo, lat, lng } = req.body;
  if ([codigo, color, modelo, lat, lng].some((v) => v === undefined || v === null)) {
    return res.status(400).json({ error: "Faltan datos: codigo, color, modelo, lat, lng" });
  }

  const exists = Bicicleta.findByCode(codigo);
  if (exists) {
    return res.status(409).json({ error: "Ya existe una bicicleta con ese codigo" });
  }

  const bici = Bicicleta.create(Number(codigo), color, modelo, [Number(lat), Number(lng)]);
  return res.status(201).json({ bicicleta: bici.toJSON() });
});

router.put("/bicicletas/:codigo", (req, res) => {
  const bici = Bicicleta.findByCode(req.params.codigo);
  if (!bici) {
    return res.status(404).json({ error: "Bicicleta no encontrada" });
  }

  const { color, modelo, lat, lng } = req.body;
  if (color) bici.color = color;
  if (modelo) bici.modelo = modelo;
  if (lat !== undefined && lng !== undefined) bici.ubicacion = [Number(lat), Number(lng)];

  return res.json({ bicicleta: bici.toJSON() });
});

router.delete("/bicicletas/:codigo", (req, res) => {
  const deleted = Bicicleta.removeByCode(req.params.codigo);
  if (!deleted) {
    return res.status(404).json({ error: "Bicicleta no encontrada" });
  }
  return res.json({ deleted: deleted.toJSON() });
});

router.get("/bicicletas-db", async (req, res) => {
  try {
    const bicis = await BicicletaModel.find().lean();
    return res.json({ bicicletas: bicis });
  } catch (error) {
    return res.status(500).json({ error: "No fue posible consultar MongoDB", detail: error.message });
  }
});

module.exports = router;
