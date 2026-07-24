const { admin } = require('./_supabase');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const { plantId, moisture, sunlight } = req.body || {};
  const { data: plant, error } = await admin.from('plants').select('*').eq('id', plantId).single();
  if (error || !plant) return res.status(404).json({ error: 'Plant not found' });

  const currentMoisture = moisture != null ? moisture : plant.moisture;
  const currentSun = sunlight != null ? sunlight : plant.sunlight;
  const species = (plant.species || '').toLowerCase();

  const advice = [];
  if (currentMoisture < 35) advice.push('Soil is dry — water now (light soak).');
  else if (currentMoisture < 50) advice.push('Soil a bit low — check again in 1-2 days.');
  else advice.push('Soil moisture looks good — no water needed now.');

  if (currentSun < 4) advice.push('Low light — consider moving to brighter spot.');
  else if (currentSun > 10) advice.push('High light — ensure plant is not wilting; provide shade if needed.');
  else advice.push('Light level is adequate.');

  if (species.includes('aloe') || species.includes('succulent')) advice.push('Succulents prefer infrequent deep watering.');
  if (species.includes('basil') || species.includes('tomato')) advice.push('Herbs and tomato like consistent moisture and good sunlight.');

  return res.status(200).json({ plant, assessment: { moisture: currentMoisture, sunlight: currentSun }, advice });
};
