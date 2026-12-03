import React, { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'

const STORAGE_KEY = 'phc_kick_state_v1'
const TWO_HOURS_MS = 2 * 60 * 60 * 1000

export default function KickCounter() {
  const [count, setCount] = useState(0)
  const [startedAt, setStartedAt] = useState(null)
  const [now, setNow] = useState(Date.now())
  const intervalRef = useRef(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        setCount(parsed.count || 0)
        setStartedAt(parsed.startedAt || null)
      }
    } catch (e) {
      // ignore
    }

    intervalRef.current = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(intervalRef.current)
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ count, startedAt }))
  }, [count, startedAt])

  useEffect(() => {
    if (!startedAt) return
    if (Date.now() - startedAt >= TWO_HOURS_MS) {
      handleReset()
    }
  }, [now])

  function handleKick() {
    if (!startedAt) setStartedAt(Date.now())
    setCount((c) => c + 1)
  }

  function handleReset() {
    setCount(0)
    setStartedAt(null)
  }

  const timeLeft = startedAt ? Math.max(0, TWO_HOURS_MS - (Date.now() - startedAt)) : 0
  const minutes = Math.floor(timeLeft / 60000)
  const seconds = Math.floor((timeLeft % 60000) / 1000)

  let status = { icon: '✅', text: 'Normal fetal activity', color: { text: '#059669', bg: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)' } }
  if (count < 10) status = { icon: '⚠️', text: 'Too few kicks — please consult your doctor', color: { text: '#b45309', bg: 'linear-gradient(135deg, #fef3c7 0%, #fcd34d 100%)' } }
  if (count > 50) status = { icon: '🔴', text: 'Excessive fetal movement — consider monitoring', color: { text: '#991b1b', bg: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)' } }

  const countVariants = {
    bump: { scale: [1, 1.15, 1], transition: { duration: 0.3 } }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '24px'
      }}
    >
      {/* Main Kick Button */}
      <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
        <motion.div
          animate={{
            boxShadow: startedAt ? ['0 0 0 0 rgba(219, 39, 119, 0.4)', '0 0 0 20px rgba(219, 39, 119, 0)'] : 'none'
          }}
          transition={{ duration: 1.5, repeat: startedAt ? Infinity : 0 }}
          style={{ borderRadius: '50%' }}
        >
          <motion.button
            onClick={handleKick}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            animate={count > 0 ? { rotate: [0, 3, -3, 0] } : {}}
            transition={{ type: 'spring', stiffness: 300, damping: 10 }}
            style={{
              width: '160px',
              height: '160px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #fb7185 0%, #f43f5e 100%)',
              border: 'none',
              color: '#fff',
              fontSize: '32px',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 12px 40px rgba(219, 39, 119, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              transition: 'all 0.3s',
              lineHeight: '1.2'
            }}
          >
            👶 Kick
          </motion.button>
        </motion.div>
      </div>

      {/* Count Display */}
      <motion.div
        variants={countVariants}
        animate={count > 0 ? 'bump' : 'rest'}
        style={{
          fontSize: '48px',
          fontWeight: 700,
          background: 'linear-gradient(135deg, #fb7185 0%, #f43f5e 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          minWidth: '120px',
          textAlign: 'center'
        }}
      >
        {count}
      </motion.div>

      {/* Timer Display */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{
          fontSize: '16px',
          color: '#6b7280',
          textAlign: 'center',
          fontWeight: 600,
          padding: '12px 20px',
          background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
          borderRadius: '10px',
          minWidth: '180px'
        }}
      >
        {startedAt ? (
          <>
            <div style={{ fontSize: '24px', fontWeight: 700, color: '#fb7185' }}>{minutes}m {seconds}s</div>
            <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '4px' }}>Time left in session</div>
          </>
        ) : (
          <div style={{ color: '#9ca3af' }}>⏱️ Timer ready — tap to start</div>
        )}
      </motion.div>

      {/* Status Indicator */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        style={{
          background: status.color.bg,
          border: `2px solid ${status.color.text}`,
          borderRadius: '12px',
          padding: '16px',
          textAlign: 'center',
          width: '100%',
          maxWidth: '320px'
        }}
      >
        <div style={{ fontSize: '24px', marginBottom: '8px' }}>{status.icon}</div>
        <div style={{ fontSize: '14px', fontWeight: 600, color: status.color.text }}>
          {status.text}
        </div>
      </motion.div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '280px' }}>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleReset}
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
            border: 'none',
            color: '#fff',
            fontWeight: 600,
            fontSize: '14px',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(99, 102, 241, 0.25)',
            transition: 'all 0.3s'
          }}
        >
          🔄 Reset
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => { setCount(0) }}
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: '10px',
            background: 'transparent',
            border: '1.5px solid #e5e7eb',
            color: '#6b7280',
            fontWeight: 600,
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.target.style.borderColor = '#6366f1'
            e.target.style.color = '#6366f1'
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = '#e5e7eb'
            e.target.style.color = '#6b7280'
          }}
        >
          🗑️ Clear
        </motion.button>
      </div>
    </motion.div>
  )
}
