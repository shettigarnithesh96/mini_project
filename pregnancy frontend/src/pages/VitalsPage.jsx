import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function VitalsPage(){
  const nav = useNavigate()
  useEffect(()=>{
    // Vitals feature removed — redirect to dashboard
    const t = setTimeout(()=>nav('/dashboard'), 600)
    return ()=>clearTimeout(t)
  },[nav])

  return (
    <div style={{ width:'100%', maxWidth:900, margin:'0 auto', padding:32 }}>
      <h2 style={{ fontSize:22, fontWeight:700 }}>Vitals Removed</h2>
      <p style={{ color:'#6b7280' }}>The Vitals tracker has been removed from the app. Redirecting to Dashboard…</p>
    </div>
  )
}
