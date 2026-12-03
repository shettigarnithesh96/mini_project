import React, { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const STORAGE_KEY = 'phc_reminders_v1'

function startOfMonth(year, month){ return new Date(year, month, 1) }
function daysInMonth(year, month){ return new Date(year, month+1, 0).getDate() }

export default function RemindersPage(){
  const nav = useNavigate()
  const [items, setItems] = useState([])
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const today = new Date()
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [selectedDate, setSelectedDate] = useState(null)

  useEffect(()=>{
    try{ const raw = localStorage.getItem(STORAGE_KEY); if(raw) setItems(JSON.parse(raw)) }catch(e){}
  },[])

  useEffect(()=>{ localStorage.setItem(STORAGE_KEY, JSON.stringify(items)) },[items])

  function add(){ if(!title||!date) return; setItems(prev=>[{id:Date.now(),title, date}, ...prev]); setTitle(''); setDate('') }
  function remove(id){ setItems(prev=>prev.filter(i=>i.id!==id)) }

  const remindersByDate = useMemo(()=>{
    const map = {}
    for(const it of items){ if(!it.date) continue; (map[it.date] = map[it.date]||[]).push(it) }
    return map
  },[items])

  function prevMonth(){ const d = new Date(viewYear, viewMonth-1, 1); setViewYear(d.getFullYear()); setViewMonth(d.getMonth()) }
  function nextMonth(){ const d = new Date(viewYear, viewMonth+1, 1); setViewYear(d.getFullYear()); setViewMonth(d.getMonth()) }

  const monthDays = useMemo(()=>{
    const first = startOfMonth(viewYear, viewMonth)
    const startWeekday = first.getDay() // 0 Sun
    const total = daysInMonth(viewYear, viewMonth)
    const arr = []
    for(let i=0;i<startWeekday;i++) arr.push(null)
    for(let d=1; d<=total; d++) arr.push(new Date(viewYear, viewMonth, d))
    return arr
  },[viewYear, viewMonth])

  function selectDay(d){ if(!d) return; const iso = d.toISOString().slice(0,10); setSelectedDate(iso) }
  function handleChange(setter){
    return (e) => setter(e.target.value)
  }

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ duration:0.4 }} style={{ width:'100%', maxWidth:900, margin:'0 auto', padding:24 }}>
      <h2 style={{ fontSize:24, fontWeight:700 }}>Check-up Reminders</h2>
      <p style={{ color:'#6b7280' }}>Add reminders for prenatal check-ups and post-delivery follow-ups. Use the calendar to view reminders by date.</p>

      {/* Add form */}
      <div style={{ display:'flex', gap:8, marginTop:12 }}>
        <input placeholder="Title" value={title} onChange={handleChange(setTitle)} style={{ flex:1, padding:10, borderRadius:10, border:'1.5px solid #e5e7eb' }} />
        <input type="date" value={date} onChange={handleChange(setDate)} style={{ padding:10, borderRadius:10, border:'1.5px solid #e5e7eb' }} />
        <button onClick={add} style={{ padding:'10px 14px', borderRadius:10, background:'linear-gradient(135deg,#06b6d4,#0891b2)', color:'#fff', border:'none' }}>Add</button>
      </div>

      {/* Calendar */}
      <div style={{ display:'flex', gap:20, marginTop:18 }}>
        <div style={{ width:360 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
            <button onClick={prevMonth} style={{ padding:'6px 10px', borderRadius:8, border:'1px solid #e5e7eb', background:'transparent' }}>◀</button>
            <div style={{ fontWeight:700 }}>{new Date(viewYear, viewMonth).toLocaleString(undefined, { month:'long', year:'numeric' })}</div>
            <button onClick={nextMonth} style={{ padding:'6px 10px', borderRadius:8, border:'1px solid #e5e7eb', background:'transparent' }}>▶</button>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:6, textAlign:'center', marginBottom:6, color:'#6b7280', fontSize:12 }}>
            {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=> <div key={d}>{d}</div>)}
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:6 }}>
            {monthDays.map((d, i) => {
              if(!d) return <div key={'n'+i} />
              const iso = d.toISOString().slice(0,10)
              const has = !!remindersByDate[iso]
              const isToday = iso === new Date().toISOString().slice(0,10)
              return (
                <div key={iso} onClick={()=>selectDay(d)} style={{ padding:8, borderRadius:8, background: isToday ? 'linear-gradient(135deg,#fff5f7,#fff0f6)' : '#fff', border: has ? '1.5px solid #fb7185' : '1px solid #f3f4f6', cursor:'pointer' }}>
                  <div style={{ fontWeight:700 }}>{d.getDate()}</div>
                  {has && <div style={{ marginTop:6, fontSize:11, color:'#fb7185' }}>{remindersByDate[iso].length} reminder(s)</div>}
                </div>
              )
            })}
          </div>
        </div>

        {/* Selected day / list */}
        <div style={{ flex:1 }}>
          <div style={{ fontWeight:700, marginBottom:8 }}>{selectedDate ? `Reminders for ${selectedDate}` : 'All Reminders'}</div>
          <div style={{ maxHeight:400, overflow:'auto' }}>
            {selectedDate ? (
              (remindersByDate[selectedDate]||[]).map(it=> (
                <div key={it.id} style={{ padding:12, borderRadius:10, background:'#fff', border:'1px solid #f3f4f6', marginTop:8, display:'flex', justifyContent:'space-between' }}>
                  <div>
                    <div style={{ fontWeight:700 }}>{it.title}</div>
                    <div style={{ color:'#6b7280', fontSize:13 }}>{it.date}</div>
                  </div>
                  <div><button onClick={()=>remove(it.id)} style={{ padding:'8px 10px', borderRadius:8, border:'1px solid #e5e7eb', background:'transparent' }}>Remove</button></div>
                </div>
              ))
            ) : (
              items.length === 0 ? <div style={{ color:'#9ca3af' }}>No reminders yet.</div> : items.map(it=> (
                <div key={it.id} style={{ padding:12, borderRadius:10, background:'#fff', border:'1px solid #f3f4f6', marginTop:8, display:'flex', justifyContent:'space-between' }}>
                  <div>
                    <div style={{ fontWeight:700 }}>{it.title}</div>
                    <div style={{ color:'#6b7280', fontSize:13 }}>{it.date}</div>
                  </div>
                  <div><button onClick={()=>remove(it.id)} style={{ padding:'8px 10px', borderRadius:8, border:'1px solid #e5e7eb', background:'transparent' }}>Remove</button></div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div style={{ marginTop:18 }}>
        <button onClick={()=>nav('/dashboard')} style={{ padding:'10px 14px', borderRadius:10, border:'1.5px solid #e5e7eb', background:'transparent' }}>← Back</button>
      </div>
    </motion.div>
  )
}
