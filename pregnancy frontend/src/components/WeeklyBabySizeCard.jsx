import React from 'react'
export default function WeeklyBabySizeCard({ week }){
  if(!week) return null
  const { weekNumber, lengthCm, weightG, sizeName } = week

  return (
    <div style={{ borderRadius:16, padding:18, background: 'linear-gradient(135deg,#fff7ed,#fff4f6)', boxShadow: '0 10px 30px rgba(0,0,0,0.06)', width:260, display:'flex', flexDirection:'column', alignItems:'flex-start' }}>
      <div style={{ textAlign:'left', width: '100%' }}>
        <div style={{ fontSize:14, fontWeight:700, color:'#6b7280' }}>Week {weekNumber}</div>
        <div style={{ fontSize:18, fontWeight:800, marginTop:6 }}>{sizeName}</div>
        <div style={{ fontSize:13, color:'#6b7280', marginTop:8 }}>Length:&nbsp;<strong>{lengthCm} cm</strong></div>
        <div style={{ fontSize:13, color:'#6b7280' }}>Weight:&nbsp;<strong>{weightG} g</strong></div>
      </div>
    </div>
  )
}

