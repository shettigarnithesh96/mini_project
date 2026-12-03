import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const REM_KEY = 'phc_reminders_v1'
const SNOOZE_KEY = 'phc_reminders_snooze_v1'

function loadReminders(){
  try{ const raw = localStorage.getItem(REM_KEY); return raw ? JSON.parse(raw) : [] }catch(e){ return [] }
}

function loadSnoozes(){
  try{ const raw = localStorage.getItem(SNOOZE_KEY); return raw ? JSON.parse(raw) : {} }catch(e){ return {} }
}

function saveSnoozes(obj){ localStorage.setItem(SNOOZE_KEY, JSON.stringify(obj)) }

export default function RemindersNotifier(){
  const [due, setDue] = useState([])
  const [snoozes, setSnoozes] = useState(() => loadSnoozes())
  const navigate = useNavigate()

  useEffect(()=>{
    const check = () => {
      const items = loadReminders()
      const s = loadSnoozes()
      const now = new Date()
      const dueNow = items.filter(it => {
        if(!it.date) return false
        // parse YYYY-MM-DD
        const d = new Date(it.date + 'T09:00:00')
        // skip if snoozed until future
        const snoozeUntil = s[it.id]
        if(snoozeUntil && Number(snoozeUntil) > Date.now()) return false
        return d <= now
      })
      setDue(dueNow)
      setSnoozes(s)
    }

    check()
    const id = setInterval(check, 30_000) // check every 30s
    return ()=> clearInterval(id)
  },[])

  function dismiss(id){
    // snooze 100 years effectively dismissed
    const s = { ...snoozes, [id]: Date.now() + 1000*60*60*24*365*100 }
    setSnoozes(s); saveSnoozes(s); setDue(d=>d.filter(x=>x.id!==id))
  }

  function snooze(id, days=1){
    const s = { ...snoozes, [id]: Date.now() + 1000*60*60*24*days }
    setSnoozes(s); saveSnoozes(s); setDue(d=>d.filter(x=>x.id!==id))
  }

  if(due.length === 0) return null

  return (
    <div style={{ position:'fixed', top:72, left:0, right:0, display:'flex', justifyContent:'center', zIndex:60, pointerEvents:'none' }}>
      <div style={{ width:'100%', maxWidth:960, padding:'0 16px', pointerEvents:'auto' }}>
        <AnimatePresence>
          {due.map(it=> (
            <motion.div key={it.id} initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-8 }} transition={{ duration:0.3 }} style={{ marginBottom:12 }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, padding:12, borderRadius:12, background:'linear-gradient(135deg,#fff7ed,#fffbeb)', border:'1px solid #fbd38d', boxShadow:'0 12px 30px rgba(0,0,0,0.06)' }}>
                <div>
                  <div style={{ fontWeight:800, color:'#92400e' }}>{it.title || 'Reminder'}</div>
                  <div style={{ color:'#6b7280', fontSize:13 }}>{it.date} — {it.title && <span>{it.title}</span>}</div>
                </div>
                <div style={{ display:'flex', gap:8 }}>
                  <button onClick={()=>navigate('/reminders')} style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', background:'white' }}>View</button>
                  <button onClick={()=>snooze(it.id,1)} style={{ padding:'8px 12px', borderRadius:8, background:'linear-gradient(135deg,#06b6d4,#0891b2)', color:'#fff', border:'none' }}>Snooze 1d</button>
                  <button onClick={()=>dismiss(it.id)} style={{ padding:'8px 12px', borderRadius:8, background:'linear-gradient(135deg,#ef4444,#f97373)', color:'#fff', border:'none' }}>Dismiss</button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
