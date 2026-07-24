const data = require('./_data');

module.exports = (req, res) => {
  const method = req.method;

  if (method === 'GET'){
    const plants = data.getAllPlants();
    return res.status(200).json(plants);
  }

  if (method === 'POST'){
    const body = req.body || {};
    const plant = data.addPlant(body);
    return res.status(201).json(plant);
  }

  if (method === 'PUT' || method === 'PATCH'){
    const id = req.query && (req.query.id || req.url.split('?')[1]);
    // Vercel passes query parameters in req.query for frameworks; fallback to body.id
    const body = req.body || {};
    const targetId = body.id || (req.query && req.query.id);
    if (!targetId) return res.status(400).json({ error: 'id required' });
    const updated = data.updatePlant(targetId, body);
    if (!updated) return res.status(404).json({ error: 'Not found' });
    return res.status(200).json(updated);
  }

  if (method === 'DELETE'){
    const targetId = req.query && req.query.id;
    if (!targetId) return res.status(400).json({ error: 'id required' });
    data.deletePlant(targetId);
    return res.status(204).end();
  }

  res.setHeader('Allow', 'GET,POST,PUT,PATCH,DELETE');
  return res.status(405).end();
};
