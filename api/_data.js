const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'backend', 'garden.json');

let state = { plants: [], nextId: 1 };

function load() {
  if (fs.existsSync(file)) {
    try {
      const raw = fs.readFileSync(file, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.plants)) {
        state = { plants: parsed.plants.map(p => ({ ...p })), nextId: (parsed.nextId || (parsed.plants.length + 1)) };
      }
    } catch (e) {
      // ignore
    }
  }
  // seed if empty
  if (!state.plants || state.plants.length === 0) {
    state.plants = [
      { id: 1, name: 'Basil', species: 'basil', moisture: 40, sunlight: 6 },
      { id: 2, name: 'Aloe', species: 'aloe', moisture: 30, sunlight: 4 },
      { id: 3, name: 'Tomato', species: 'tomato', moisture: 55, sunlight: 8 }
    ];
    state.nextId = 4;
  }
}

load();

function getAllPlants(){ return state.plants; }
function getPlantById(id){ return state.plants.find(p => p.id === Number(id)); }
function addPlant({name, species, moisture=50, sunlight=6}){
  const plant = { id: state.nextId++, name, species, moisture, sunlight };
  state.plants.push(plant);
  return plant;
}
function updatePlant(id, changes){
  const p = getPlantById(id);
  if (!p) return null;
  if (changes.name !== undefined) p.name = changes.name;
  if (changes.species !== undefined) p.species = changes.species;
  if (changes.moisture !== undefined) p.moisture = changes.moisture;
  if (changes.sunlight !== undefined) p.sunlight = changes.sunlight;
  return p;
}
function deletePlant(id){
  const before = state.plants.length;
  state.plants = state.plants.filter(p => p.id !== Number(id));
  return state.plants.length < before;
}

module.exports = { getAllPlants, getPlantById, addPlant, updatePlant, deletePlant };
