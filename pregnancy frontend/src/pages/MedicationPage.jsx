import React from 'react'
import MedicationChecker from '../components/MedicationChecker'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

export default function MedicationPage(){
  const nav = useNavigate()
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ duration:0.4 }} style={{ width:'100%', maxWidth:900, margin:'0 auto', padding:32 }}>
      <motion.div initial={{ x:-12 }} animate={{ x:0 }} transition={{ duration:0.45 }} style={{ marginBottom:20 }}>
        <h2 style={{ fontSize:28, fontWeight:700, margin:0 }}>Medication Safety</h2>
        <p style={{ color:'#6b7280', marginTop:6 }}>Check whether common medications are considered safe during pregnancy.</p>
      </motion.div>

      <MedicationChecker />

      <div style={{ marginTop:18 }}>
        <button onClick={() => nav('/dashboard')} style={{ padding:'10px 14px', borderRadius:10, border:'1.5px solid #e5e7eb', background:'transparent' }}>← Back</button>
      </div>
    </motion.div>
  )
}
