import React from 'react'
import { Routes, Route, Navigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import HealthForm from './pages/HealthForm'
import KickPage from './pages/KickPage'
import GrowthPage from './pages/GrowthPage'
import MedicationPage from './pages/MedicationPage'
import RemindersPage from './pages/RemindersPage'
import RemindersNotifier from './components/RemindersNotifier'

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.4, ease: 'easeInOut' }}
  >
    {children}
  </motion.div>
)

export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #fef5e7 0%, #f0f9ff 50%, #fce7f3 100%)' }} className="text-gray-800">
      <nav style={{
        padding: '16px 20px',
        display: 'flex',
        gap: '24px',
        alignItems: 'center',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,250,245,0.98) 100%)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(219,39,119,0.1)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <Link to="/" style={{textDecoration:'none',color:'#8b5cf6',fontWeight:700, fontSize: '15px', transition: 'all 0.3s', position: 'relative'}}>Home</Link>
        <Link to="/dashboard" style={{textDecoration:'none',color:'#ec4899',fontWeight:700, fontSize: '15px', transition: 'all 0.3s'}}>Dashboard</Link>
        <Link to="/medications" style={{textDecoration:'none',color:'#ef4444',fontWeight:700, fontSize: '15px', transition: 'all 0.3s'}}>Medications</Link>
        <Link to="/reminders" style={{textDecoration:'none',color:'#0ea5a4',fontWeight:700, fontSize: '15px', transition: 'all 0.3s'}}>Reminders</Link>
      </nav>

      <RemindersNotifier />
      <div style={{ minHeight: 'calc(100vh - 70px)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: '32px', paddingBottom: '32px' }}>
        <Routes>
          <Route path="/" element={<PageTransition><Login /></PageTransition>} />
          <Route path="/dashboard" element={<PageTransition><Dashboard /></PageTransition>} />
          <Route path="/health" element={<PageTransition><HealthForm /></PageTransition>} />
          <Route path="/kick" element={<PageTransition><KickPage /></PageTransition>} />
          <Route path="/growth" element={<PageTransition><GrowthPage /></PageTransition>} />
          <Route path="/medications" element={<PageTransition><MedicationPage /></PageTransition>} />
          <Route path="/reminders" element={<PageTransition><RemindersPage /></PageTransition>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  )
}
