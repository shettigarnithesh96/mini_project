import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function validate() {
    setError('')
    const re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i
    if (!re.test(email)) return setError('Please enter a valid email')
    if (!password) return setError('Password is required')
    return true
  }

  function onLogin(e) {
    e.preventDefault()
    if (validate() === true) {
      navigate('/dashboard')
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  }

  return (
    <div style={{ width: '100%', maxWidth: '420px', margin: '0 auto', padding: '16px' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(255,250,245,0.99) 100%)',
          borderRadius: '28px',
          padding: '40px',
          boxShadow: '0 20px 60px rgba(219, 39, 119, 0.12)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.8)'
        }}
      >
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.h1
            variants={itemVariants}
            style={{
              fontSize: '28px',
              fontWeight: 700,
              marginBottom: '8px',
              background: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            Pregnancy Health Companion
          </motion.h1>

          <motion.p variants={itemVariants} style={{ fontSize: '14px', color: '#6b7280', marginBottom: '28px', lineHeight: '1.6' }}>
            A gentle space to track your pregnancy wellness and baby's growth. 🤰💕
          </motion.p>

          <motion.form onSubmit={onLogin} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <motion.div variants={itemVariants}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#374151', marginBottom: '8px' }}>Email</label>
              <motion.input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                whileFocus={{ scale: 1.01 }}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  border: '1.5px solid #e5e7eb',
                  fontSize: '14px',
                  background: '#f9fafb',
                  transition: 'all 0.2s',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = '#db2777'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#374151', marginBottom: '8px' }}>Password</label>
              <motion.input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                whileFocus={{ scale: 1.01 }}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  border: '1.5px solid #e5e7eb',
                  fontSize: '14px',
                  background: '#f9fafb',
                  transition: 'all 0.2s',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = '#db2777'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </motion.div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ fontSize: '13px', color: '#dc2626', padding: '10px', background: 'rgba(220, 38, 38, 0.05)', borderRadius: '8px', borderLeft: '3px solid #dc2626' }}
              >
                {error}
              </motion.div>
            )}

            <motion.div variants={itemVariants} style={{ display: 'flex', gap: '12px' }}>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, boxShadow: '0 10px 25px rgba(219, 39, 119, 0.25)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
                  border: 'none',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 6px 20px rgba(219, 39, 119, 0.25)',
                  transition: 'all 0.3s'
                }}
              >
                Login
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02, boxShadow: '0 10px 25px rgba(167, 139, 250, 0.25)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  if (validate() === true) navigate('/dashboard')
                }}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #a78bfa 0%, #c084fc 100%)',
                  border: 'none',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 6px 20px rgba(167, 139, 250, 0.25)',
                  transition: 'all 0.3s'
                }}
              >
                Sign Up
              </motion.button>
            </motion.div>
          </motion.form>
        </motion.div>
      </motion.div>
    </div>
  )
}
