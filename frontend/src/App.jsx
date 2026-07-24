import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { supabase } from './supabaseClient'

export default function App(){
  const [plants, setPlants] = useState([])
  const [selected, setSelected] = useState(null)
  const [advice, setAdvice] = useState(null)
  const [email, setEmail] = useState('')
  const [user, setUser] = useState(null)
  const [loadingAuth, setLoadingAuth] = useState(false)

  useEffect(()=>{ fetchPlants(); const s = supabase.auth.onAuthStateChange((event, session)=>{ setUser(session?.user || null) }); return ()=> s.subscription.unsubscribe(); }, [])

  const apiBase = (typeof window !== 'undefined' && window.location.hostname.includes('localhost')) ? 'http://localhost:3000' : '';

  async function fetchPlants(){
    const res = await axios.get(`${apiBase}/api/plants`)
    setPlants(res.data)
  }

  async function askAdvice(plant){
    setSelected(plant)
    const token = (await supabase.auth.getSession()).data?.session?.access_token
    const headers = token ? { Authorization: `Bearer ${token}` } : {}
    const res = await axios.post(`${apiBase}/api/advice`, { plantId: plant.id }, { headers })
    setAdvice(res.data)
  }

  async function signIn(){
    setLoadingAuth(true)
    const { error } = await supabase.auth.signInWithOtp({ email })
    setLoadingAuth(false)
    if (error) alert(error.message)
    else alert('Check your email for a magic link to sign in.')
  }

  async function signOut(){
    await supabase.auth.signOut();
    setUser(null)
  }

  return (
    <div style={{padding:20,fontFamily:'sans-serif'}}>
      <h1>GardenMate</h1>
      <p>Smart garden assistant — select a plant and request advice.</p>

      <div style={{marginBottom:16}}>
        {user ? (
          <div>
            Signed in as {user.email} <button onClick={signOut}>Sign out</button>
          </div>
        ) : (
          <div>
            <input placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} />
            <button onClick={signIn} disabled={loadingAuth}>{loadingAuth ? 'Sending...' : 'Sign in / Sign up'}</button>
            <small style={{display:'block',marginTop:6}}>Signing in gives you per-user ownership for created plants.</small>
          </div>
        )}
      </div>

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
