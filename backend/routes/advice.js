const express = require('express');
const router = express.Router();
const db = require('../db');

// Simple rule-based advice engine
router.post('/', (req, res) => {
  const { plantId, moisture, sunlight } = req.body;
  const plant = db.getPlantById(plantId);
  if (!plant) return res.status(404).json({ error: 'Plant not found' });

  const currentMoisture = moisture != null ? moisture : plant.moisture;
  const currentSun = sunlight != null ? sunlight : plant.sunlight;
  const species = (plant.species || '').toLowerCase();

  const advice = [];

  // Watering rules (example)
  if (currentMoisture < 35) advice.push('Soil is dry — water now (light soak).');
  else if (currentMoisture < 50) advice.push('Soil a bit low — check again in 1-2 days.');
  else advice.push('Soil moisture looks good — no water needed now.');

  // Sunlight rules
  if (currentSun < 4) advice.push('Low light — consider moving to brighter spot.');
  else if (currentSun > 10) advice.push('High light — ensure plant is not wilting; provide shade if needed.');
  else advice.push('Light level is adequate.');

  // Species-specific hint
  if (species.includes('aloe') || species.includes('succulent')) advice.push('Succulents prefer infrequent deep watering.');
  if (species.includes('basil') || species.includes('tomato')) advice.push('Herbs and tomato like consistent moisture and good sunlight.');

  res.json({ plant, assessment: { moisture: currentMoisture, sunlight: currentSun }, advice });
});

module.exports = router;