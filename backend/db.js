const fs = require('fs');
const path = require('path');
const dbPath = path.join(__dirname, 'garden.json');

function load(){
  if (!fs.existsSync(dbPath)){
    const init = { plants: [], nextId: 1 };
    fs.writeFileSync(dbPath, JSON.stringify(init, null, 2));
  }
  return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
}

function save(data){
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

function getAllPlants(){
  const db = load();
  return db.plants;
}

function getPlantById(id){
  const db = load();
  return db.plants.find(p => p.id === Number(id));
}

function addPlant({name, species, moisture=50, sunlight=6}){
  const db = load();
  const plant = { id: db.nextId++, name, species, moisture, sunlight };
  db.plants.push(plant);
  save(db);
  return plant;
}

function updatePlant(id, {name, species, moisture, sunlight}){
  const db = load();
  const p = db.plants.find(x => x.id === Number(id));
  if (!p) return null;
  if (name !== undefined) p.name = name;
  if (species !== undefined) p.species = species;
  if (moisture !== undefined) p.moisture = moisture;
  if (sunlight !== undefined) p.sunlight = sunlight;
  save(db);
  return p;
}

function deletePlant(id){
  const db = load();
  const before = db.plants.length;
  db.plants = db.plants.filter(p => p.id !== Number(id));
  save(db);
  return db.plants.length < before;
}

// Seed sample data if empty
const _db = load();
if (_db.plants.length === 0){
  addPlant({name: 'Basil', species: 'basil', moisture: 40, sunlight: 6});
  addPlant({name: 'Aloe', species: 'aloe', moisture: 30, sunlight: 4});
  addPlant({name: 'Tomato', species: 'tomato', moisture: 55, sunlight: 8});
}

module.exports = { getAllPlants, getPlantById, addPlant, updatePlant, deletePlant };