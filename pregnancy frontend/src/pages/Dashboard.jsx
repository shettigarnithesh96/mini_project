import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Dashboard(){
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.5, ease: 'easeOut' }
    })
  }

  const logoutVariants = {
    hover: { scale: 1.05, boxShadow: '0 8px 20px rgba(220, 38, 38, 0.2)' },
    tap: { scale: 0.95 }
  }

  const cards = [
    { to: '/health', title: '📋 Health Input Form', desc: 'Enter vitals and predict pregnancy risk.' },
    { to: '/kick', title: '👶 Kick Counter', desc: 'Record fetal movement (2-hour window).' },
    { to: '/growth', title: '📏 Baby Growth by Week', desc: 'See weekly baby size comparisons.' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      style={{
        width: '100%',
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '40px 20px',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(255,250,245,0.99) 100%)',
        borderRadius: '28px',
        boxShadow: '0 20px 60px rgba(219, 39, 119, 0.1)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.8)'
      }}
    >
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:40}}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 style={{
            fontSize: '32px',
            fontWeight: 700,
            marginBottom: '8px',
            background: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Pregnancy Health Dashboard
          </h1>
          <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>Choose an area to track your wellness. 💝</p>
        </motion.div>
        <motion.div variants={logoutVariants} whileHover="hover" whileTap="tap">
          <Link to="/" style={{
            textDecoration: 'none',
            padding: '10px 16px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
            color: '#fff',
            fontWeight: 600,
            fontSize: '14px',
            cursor: 'pointer',
            display: 'inline-block',
            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.25)',
            transition: 'all 0.3s'
          }}>
            Logout
          </Link>
        </motion.div>
      </header>

      <motion.div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginTop: '32px'
        }}
      >
        {cards.map((card, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
          >
            <Link to={card.to} style={{ textDecoration: 'none', display: 'block' }}>
              <motion.div
                whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(219, 39, 119, 0.15)' }}
                whileTap={{ scale: 0.98 }}
                style={{
                  background: 'linear-gradient(135deg, #fff5f7 0%, #fff9f2 100%)',
                  borderRadius: '16px',
                  padding: '28px',
                  boxShadow: '0 8px 24px rgba(219, 39, 119, 0.08)',
                  border: '1px solid rgba(219, 39, 119, 0.1)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  cursor: 'pointer',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <h3 style={{
                  margin: '0 0 12px',
                  fontSize: '18px',
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #db2777 0%, #ec4899 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  {card.title}
                </h3>
                <p style={{
                  margin: 0,
                  fontSize: '14px',
                  color: '#6b7280',
                  lineHeight: '1.6',
                  flex: 1
                }}>
                  {card.desc}
                </p>
                <motion.div
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                  style={{
                    marginTop: '12px',
                    fontSize: '14px',
                    fontWeight: 600,
                    color: '#db2777'
                  }}
                >
                  Explore →
                </motion.div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}
