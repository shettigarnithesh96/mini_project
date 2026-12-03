import React, { useState } from 'react'
import MEDICATIONS from '../data/medications'
import { motion } from 'framer-motion'

function fuzzyMatch(input, item) {
  return item.name.includes(input) || item.display.toLowerCase().includes(input)
}

export default function MedicationChecker(){
  const [query, setQuery] = useState('')
  const [result, setResult] = useState(null)

  function handleChange(setter){
    return (e) => setter(e.target.value)
  }

  function onCheck(){
    const q = (query||'').toLowerCase().trim()
    if(!q) return setResult(null)
    // exact or fuzzy find
    let found = MEDICATIONS.find(m => m.name === q || m.display.toLowerCase() === q)
    if(!found){
      found = MEDICATIONS.find(m => fuzzyMatch(q,m))
    }
    if(found) setResult(found)
    else setResult({ name: query, display: query, category: 'unknown', note: 'No local data — consult your healthcare provider.' })
  }

  const badgeStyle = (cat) => {
    if(cat === 'safe') return { background: 'linear-gradient(135deg,#dcfce7,#bbf7d0)', color:'#166534', border:'1px solid #16a34a' }
    if(cat === 'caution') return { background: 'linear-gradient(135deg,#fef3c7,#fcd34d)', color:'#92400e', border:'1px solid #f59e0b' }
    if(cat === 'avoid') return { background: 'linear-gradient(135deg,#fee2e2,#fecaca)', color:'#7f1d1d', border:'1px solid #dc2626' }
    return { background: '#f3f4f6', color:'#374151', border:'1px solid #e5e7eb' }
  }

  return (
    <div style={{ width:'100%', maxWidth:720 }}>
      <h3 style={{ fontSize:20, fontWeight:700, marginBottom:8 }}>Medication Safety Checker</h3>
      <p style={{ color:'#6b7280', marginBottom:12 }}>Type a medication name to check common pregnancy guidance (local DB, not clinical).</p>

      <div style={{ display:'flex', gap:12, marginBottom:12 }}>
        <input value={query} onChange={handleChange(setQuery)} placeholder="e.g. ibuprofen" style={{ flex:1, padding:10, borderRadius:10, border:'1.5px solid #e5e7eb' }} />
        <motion.button whileHover={{ scale:1.03 }} whileTap={{ scale:0.97 }} onClick={onCheck} style={{ padding:'10px 16px', borderRadius:10, background:'linear-gradient(135deg,#06b6d4,#0891b2)', color:'#fff', border:'none', fontWeight:700 }}>Check</motion.button>
      </div>

      {result && (
        <motion.div initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} style={{ padding:16, borderRadius:12, background:'#fff', border:'1px solid #f3f4f6', boxShadow:'0 8px 20px rgba(0,0,0,0.04)' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <div>
              <div style={{ fontSize:18, fontWeight:700 }}>{result.display}</div>
              <div style={{ fontSize:13, color:'#6b7280', marginTop:6 }}>{result.note}</div>
            </div>
            <div style={{ marginLeft:12 }}>
              <div style={{ padding:'8px 12px', borderRadius:10, fontWeight:700, ...badgeStyle(result.category) }}>{(result.category||'unknown').toUpperCase()}</div>
            </div>
          </div>
          {result.category === 'avoid' && <div style={{ marginTop:10, color:'#7f1d1d', fontWeight:700 }}>Avoid this medication — seek medical advice immediately if taken.</div>}
          {result.category === 'caution' && <div style={{ marginTop:10, color:'#92400e', fontWeight:600 }}>Use with caution — consult your healthcare provider.</div>}
          {result.category === 'unknown' && <div style={{ marginTop:10, color:'#374151' }}>No local information; consult a healthcare professional.</div>}
        </motion.div>
      )}
    </div>
  )
}
