const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
  const rows = db.getAllPlants();
  res.json(rows);
});

router.get('/:id', (req, res) => {
  const row = db.getPlantById(req.params.id);
  if (!row) return res.status(404).json({error: 'Not found'});
  res.json(row);
});

router.post('/', (req, res) => {
  const {name, species, moisture=50, sunlight=6} = req.body;
  const plant = db.addPlant({name, species, moisture, sunlight});
  res.status(201).json(plant);
});

router.put('/:id', (req, res) => {
  const plant = db.updatePlant(req.params.id, req.body);
  if (!plant) return res.status(404).json({error: 'Not found'});
  res.json(plant);
});

router.delete('/:id', (req, res) => {
  db.deletePlant(req.params.id);
  res.status(204).end();
});

module.exports = router;