import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function App(){
  const [plants, setPlants] = useState([])
  const [selected, setSelected] = useState(null)
  const [advice, setAdvice] = useState(null)

  useEffect(()=>{ fetchPlants() }, [])

  const apiBase = (typeof window !== 'undefined' && window.location.hostname.includes('localhost')) ? 'http://localhost:3000' : '';

  async function fetchPlants(){
    const res = await axios.get(`${apiBase}/api/plants`)
    setPlants(res.data)
  }

  async function askAdvice(plant){
    setSelected(plant)
    const res = await axios.post(`${apiBase}/api/advice`, { plantId: plant.id })
    setAdvice(res.data)
  }

  return (
    <div style={{padding:20,fontFamily:'sans-serif'}}>
      <h1>GardenMate</h1>
      <p>Smart garden assistant — select a plant and request advice.</p>

      <div style={{display:'flex',gap:20}}>
        <div style={{flex:1}}>
          <h2>Plants</h2>
          <ul>
            {plants.map(p=> (
              <li key={p.id}>
                <strong>{p.name}</strong> ({p.species}) — moisture: {p.moisture}% — sun: {p.sunlight}h
                <button onClick={()=>askAdvice(p)} style={{marginLeft:10}}>Get advice</button>
              </li>
            ))}
          </ul>
        </div>

        <div style={{flex:1}}>
          <h2>Advice</h2>
          {advice ? (
            <div>
              <h3>{advice.plant.name} — assessment</h3>
              <p>Moisture: {advice.assessment.moisture} — Sunlight: {advice.assessment.sunlight}</p>
              <ul>{advice.advice.map((a,i)=>(<li key={i}>{a}</li>))}</ul>
            </div>
          ) : <p>No advice requested yet.</p>}
        </div>
      </div>
    </div>
  )
}
