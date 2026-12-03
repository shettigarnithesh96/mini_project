import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const STORAGE_KEY = 'phc_growth_history_v1'

export default function GrowthHistory(){
  const [list, setList] = useState([])
  const [week, setWeek] = useState(20)
  const [weight, setWeight] = useState('')

  function handleFieldChange(key){
    return (e) => {
      const v = e.target.value
      if(key === 'week') setWeek(Number(v))
      else if(key === 'weight') setWeight(v)
    }
  }

  useEffect(()=>{ try{ const raw = localStorage.getItem(STORAGE_KEY); if(raw) setList(JSON.parse(raw)) }catch(e){} },[])
  useEffect(()=>{ localStorage.setItem(STORAGE_KEY, JSON.stringify(list)) },[list])

  function save(){ const entry = { id:Date.now(), week: Number(week), weight: Number(weight)||0, ts:Date.now() }; setList(prev=>[entry,...prev].slice(0,200)); setWeight('') }

  return (
    <div style={{ width:'100%', maxWidth:760 }}>
      <h3 style={{ fontSize:20, fontWeight:700 }}>Growth History</h3>
      <p style={{ color:'#6b7280' }}>Save weekly baby measurements to track trends. This is local only.</p>

      <div style={{ display:'flex', gap:8, marginTop:12 }}>
        <input type="number" min="1" max="40" value={week} onChange={handleFieldChange('week')} style={{ width:100, padding:8, borderRadius:8, border:'1px solid #e5e7eb' }} />
        <input placeholder="Weight (g)" value={weight} onChange={handleFieldChange('weight')} style={{ padding:8, borderRadius:8, border:'1px solid #e5e7eb', flex:1 }} />
        <button onClick={save} style={{ padding:'8px 12px', borderRadius:8, background:'linear-gradient(135deg,#f59e0b,#d97706)', border:'none', color:'#fff' }}>Save</button>
      </div>

      <div style={{ marginTop:12 }}>
        {list.length === 0 && <div style={{ color:'#9ca3af' }}>No history yet.</div>}
        {list.map(it=> (
          <motion.div key={it.id} initial={{ opacity:0 }} animate={{ opacity:1 }} style={{ padding:10, borderRadius:8, background:'#fff', border:'1px solid #f3f4f6', marginTop:8 }}>
            <div style={{ fontWeight:700 }}>Week {it.week} — {it.weight} g</div>
            <div style={{ color:'#6b7280', fontSize:13 }}>{new Date(it.ts).toLocaleDateString()}</div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
