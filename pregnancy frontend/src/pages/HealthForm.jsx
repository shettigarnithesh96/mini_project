import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import validateInputs from '../utils/validateInputs'

export default function HealthForm(){
  const navigate = useNavigate()
  const [form, setForm] = useState({ age:'', trimester:'1', weight:'', bpS:'', bpD:'', bloodSugar:'', sleepHours:'' })
  const [risk, setRisk] = useState(null)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [warnings, setWarnings] = useState({})

  function setField(k,v){ setForm(s=>({...s,[k]:v})) }
  function handleFieldChange(k){
    return (e) => {
      const val = e?.target?.value
      setField(k, val)
      setErrors(prev => { const copy = { ...prev }; delete copy[k]; return copy })
      setWarnings(prev => { const copy = { ...prev }; delete copy[k]; return copy })
    }
  }

  async function onPredict(){
    // Validate before predicting
    setErrors({}); setWarnings({}); setRisk(null)
    const validation = validateInputs(form)
    if(!validation.valid){ setErrors(validation.errors || {}); setLoading(false); return }
    if(validation.warnings){ setWarnings(validation.warnings) }
    setLoading(true)
    try{
      const res = await fetch('http://localhost:5000/predict', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) })
      if(res.ok){ const data = await res.json(); if(data?.risk) setRisk(data.risk); else setRisk('Low') }
      else setRisk('Low')
    }catch(e){ setRisk('Low') }
    setLoading(false)
  }

  const formFields = [
    { label: 'Age', key: 'age', type: 'number', icon: '👤' },
    { label: 'Trimester', key: 'trimester', type: 'select', icon: '📅', options: ['1', '2', '3'] },
    { label: 'Weight (kg)', key: 'weight', type: 'number', icon: '⚖️' },
    { label: 'Sleep Hours', key: 'sleepHours', type: 'number', icon: '😴' },
    { label: 'BP Systolic', key: 'bpS', type: 'number', icon: '💓' },
    { label: 'BP Diastolic', key: 'bpD', type: 'number', icon: '💓' },
    { label: 'Blood Sugar (mg/dL)', key: 'bloodSugar', type: 'number', icon: '🩸' }
  ]

  const fieldVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, duration: 0.4 }
    })
  }

  const getRiskColor = () => {
    if (risk === 'High') return { bg: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)', border: '#dc2626', text: '#991b1b' }
    if (risk === 'Medium') return { bg: 'linear-gradient(135deg, #fef3c7 0%, #fcd34d 100%)', border: '#f59e0b', text: '#92400e' }
    return { bg: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)', border: '#16a34a', text: '#166534' }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      style={{
        width: '100%',
        maxWidth: '700px',
        margin: '0 auto',
        padding: '40px 20px',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(255,250,245,0.99) 100%)',
        borderRadius: '28px',
        boxShadow: '0 20px 60px rgba(219, 39, 119, 0.1)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.8)'
      }}
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: '32px' }}
      >
        <h2 style={{
          fontSize: '28px',
          fontWeight: 700,
          marginBottom: '8px',
          background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          📋 Health Input Form
        </h2>
        <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>Enter your vitals below to get a pregnancy risk assessment.</p>
      </motion.div>

      <motion.div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '16px',
          marginBottom: '28px'
        }}
      >
        {formFields.map((field, i) => (
          <motion.div key={field.key} custom={i} variants={fieldVariants} initial="hidden" animate="visible">
            <label style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}>
              <span style={{
                fontSize: '13px',
                fontWeight: 600,
                color: '#374151'
              }}>
                {field.icon} {field.label}
              </span>
              {field.type === 'select' ? (
                <motion.select
                  value={form[field.key]}
                  onChange={handleFieldChange(field.key)}
                  whileFocus={{ scale: 1.01 }}
                  style={{
                    padding: '10px 12px',
                    borderRadius: '10px',
                    border: '1.5px solid #e5e7eb',
                    fontSize: '14px',
                    background: '#f9fafb',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#06b6d4'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                >
                  {field.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </motion.select>
              ) : (
                <motion.input
                  type={field.type}
                  value={form[field.key]}
                  onChange={handleFieldChange(field.key)}
                  whileFocus={{ scale: 1.01 }}
                  placeholder="0"
                  style={{
                    padding: '10px 12px',
                    borderRadius: '10px',
                    border: '1.5px solid #e5e7eb',
                    fontSize: '14px',
                    background: '#f9fafb',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#06b6d4'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                />
              )}
              {/* field-specific error or warning */}
              {errors[field.key] && <div style={{ marginTop:8, color:'#b91c1c', fontSize:13, fontWeight:600 }}>{errors[field.key]}</div>}
              {!errors[field.key] && warnings[field.key] && <div style={{ marginTop:8, color:'#92400e', fontSize:13, fontWeight:600 }}>{warnings[field.key]}</div>}
            </label>
          </motion.div>
        ))}
      </motion.div>

      {/* global warnings if any */}
      {Object.keys(warnings).length > 0 && (
        <div style={{ marginBottom: 12 }}>
          <div style={{ background: 'linear-gradient(135deg, #fef3c7 0%, #fcd34d 100%)', color: '#92400e', padding: 12, borderRadius: 8, fontWeight:700 }}>Some fields raised warnings — review before submitting.</div>
        </div>
      )}

      <motion.div
        style={{
          display: 'flex',
          gap: '12px',
          marginBottom: risk ? '24px' : 0
        }}
      >
        <motion.button
          whileHover={{ scale: 1.02, boxShadow: '0 10px 25px rgba(6, 182, 212, 0.3)' }}
          whileTap={{ scale: 0.97 }}
          onClick={onPredict}
          disabled={loading}
          style={{
            flex: 1,
            padding: '12px 16px',
            borderRadius: '12px',
            background: loading ? '#d1d5db' : 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
            border: 'none',
            color: '#fff',
            fontWeight: 700,
            fontSize: '15px',
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: '0 6px 20px rgba(6, 182, 212, 0.25)',
            transition: 'all 0.3s',
            opacity: loading ? 0.7 : 1
          }}
        >
          {loading ? '⏳ Predicting...' : '✨ Predict Risk'}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/dashboard')}
          style={{
            padding: '12px 16px',
            borderRadius: '12px',
            background: 'transparent',
            border: '1.5px solid #e5e7eb',
            color: '#6b7280',
            fontWeight: 600,
            fontSize: '15px',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.target.style.borderColor = '#06b6d4'
            e.target.style.color = '#06b6d4'
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = '#e5e7eb'
            e.target.style.color = '#6b7280'
          }}
        >
          ← Back
        </motion.button>
      </motion.div>

      {risk && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            background: getRiskColor().bg,
            border: `2px solid ${getRiskColor().border}`,
            borderRadius: '12px',
            padding: '16px',
            textAlign: 'center',
            color: getRiskColor().text,
            fontWeight: 700,
            fontSize: '15px'
          }}
        >
          {risk === 'High' ? '⚠️ High Risk' : risk === 'Medium' ? '⚡ Medium Risk' : '✅ Low Risk'}
        </motion.div>
      )}
    </motion.div>
  )
}
