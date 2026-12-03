import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import KickCounter from '../components/KickCounter'

export default function KickPage(){
  const nav = useNavigate()
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      style={{
        width: '100%',
        maxWidth: '600px',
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
          background: 'linear-gradient(135deg, #fb7185 0%, #f43f5e 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          👶 Kick Counter
        </h2>
        <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>Record your baby's movements in a 2-hour window. Start tapping to track kicks! 💕</p>
      </motion.div>

      <div style={{ marginBottom: '28px' }}>
        <KickCounter />
      </div>

      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        <button
          onClick={() => nav('/dashboard')}
          style={{
            width: '100%',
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
            e.target.style.borderColor = '#fb7185'
            e.target.style.color = '#fb7185'
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = '#e5e7eb'
            e.target.style.color = '#6b7280'
          }}
        >
          ← Back to Dashboard
        </button>
      </motion.div>
    </motion.div>
  )
}
