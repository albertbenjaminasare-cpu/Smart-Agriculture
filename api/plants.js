const { admin } = require('./_supabase');

async function getUserFromRequest(req){
  const auth = req.headers.authorization || '';
  const token = auth.replace('Bearer ', '').trim();
  if (!token) return null;
  try {
    const { data, error } = await admin.auth.getUser(token);
    if (error) return null;
    return data && data.user ? data.user : null;
  } catch (e){
    return null;
  }
}

module.exports = async (req, res) => {
  const method = req.method;

  if (method === 'GET'){
    const { data, error } = await admin.from('plants').select('*').order('id');
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json(data || []);
  }

  if (method === 'POST'){
    const body = req.body || {};
    // optionally attach owner
    const user = await getUserFromRequest(req);
    const row = { name: body.name, species: body.species, moisture: body.moisture ?? 50, sunlight: body.sunlight ?? 6 };
    if (user) row.owner = user.id;
    const { data, error } = await admin.from('plants').insert(row).select().single();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(201).json(data);
  }

  if (method === 'PUT' || method === 'PATCH'){
    const body = req.body || {};
    const id = body.id || (req.query && req.query.id);
    if (!id) return res.status(400).json({ error: 'id required' });
    // basic ownership: allow update if admin key or owner matches
    const user = await getUserFromRequest(req);
    // fetch existing
    const { data: existing, error: e1 } = await admin.from('plants').select('*').eq('id', id).single();
    if (e1) return res.status(404).json({ error: 'Not found' });
    if (existing.owner && (!user || existing.owner !== user.id)) return res.status(403).json({ error: 'Forbidden' });

    const changes = {};
    ['name','species','moisture','sunlight'].forEach(k=>{ if (body[k] !== undefined) changes[k] = body[k]; });
    const { data, error } = await admin.from('plants').update(changes).eq('id', id).select().single();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json(data);
  }

  if (method === 'DELETE'){
    const id = req.query && req.query.id;
    if (!id) return res.status(400).json({ error: 'id required' });
    const user = await getUserFromRequest(req);
    const { data: existing, error: e1 } = await admin.from('plants').select('*').eq('id', id).single();
    if (e1) return res.status(404).json({ error: 'Not found' });
    if (existing.owner && (!user || existing.owner !== user.id)) return res.status(403).json({ error: 'Forbidden' });
    const { error } = await admin.from('plants').delete().eq('id', id);
    if (error) return res.status(500).json({ error: error.message });
    return res.status(204).end();
  }

  res.setHeader('Allow', 'GET,POST,PUT,PATCH,DELETE');
  return res.status(405).end();
};
