import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import babyGrowth from '../../baby_growth_weeks.json'

// Convert the JSON into a useful map for nearest-week lookup
const WEEKS_BY_NUM = Array.isArray(babyGrowth) ? babyGrowth.sort((a,b)=>a.weekNumber - b.weekNumber) : []
function findNearestWeek(week) {
  if (!Array.isArray(WEEKS_BY_NUM) || WEEKS_BY_NUM.length === 0) return null
  let last = WEEKS_BY_NUM[0]
  for (const w of WEEKS_BY_NUM) {
    if (week >= w.weekNumber) last = w
    else break
  }
  return last
}

export default function BabyGrowthVisualizer() {
  const [week, setWeek] = useState(8)

  const data = useMemo(() => findNearestWeek(Number(week)), [week])
  const sizeName = data && (data.sizeName || data.name) ? (data.sizeName || data.name) : 'Baby'
  const imageSrc = data && (data.imagePath || data.img) ? (data.imagePath || data.img) : ''
  const EMOJI_MAP = {
    'poppy seed': '•', 'sesame seed': '•', 'lentil': '🌱', 'blueberry': '🫐', 'raspberry': '🔴',
    'cherry': '🍒', 'strawberry': '🍓', 'lime': '🍋', 'plum': '🍑', 'peach': '🍑',
    'lemon': '🍋', 'apple': '🍎', 'avocado': '🥑', 'pear': '🍐', 'bell pepper': '🫑',
    'mango': '🥭', 'banana': '🍌', 'carrot': '🥕', 'papaya': '🥭', 'grapefruit': '🍊',
    'corn': '🌽', 'rutabaga': '🥔', 'zucchini': '🥒', 'cauliflower': '🥦', 'eggplant': '🍆',
    'butternut squash': '🥔', 'cabbage': '🥬', 'coconut': '🥥', 'jicama': '🧅', 'pineapple': '🍍',
    'cantaloupe': '🍈', 'honeydew': '🍈', 'romaine lettuce': '🥬', 'swiss chard': '🥬', 'leek bundle': '🧅',
    'mini watermelon': '🍉', 'pumpkin': '🎃'
  }
  const emoji = EMOJI_MAP[sizeName.toLowerCase()] || '🍏'

  const progressPercent = (week / 40) * 100

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Week Selector */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          marginBottom: '32px'
        }}
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px'
        }}>
          <label style={{
            fontSize: '14px',
            fontWeight: 600,
            color: '#374151'
          }}>
            Week {week} of 40
          </label>
          <span style={{
            fontSize: '13px',
            color: '#9ca3af',
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: 600
          }}>
            {Math.round(progressPercent)}% complete
          </span>
        </div>

        {/* Progress Bar */}
        <div style={{
          width: '100%',
          height: '8px',
          background: '#e5e7eb',
          borderRadius: '10px',
          overflow: 'hidden',
          marginBottom: '16px'
        }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #f59e0b 0%, #d97706 100%)',
              borderRadius: '10px'
            }}
          />
        </div>

        {/* Range Slider */}
        <motion.input
          type="range"
          min="1"
          max="40"
          value={week}
          onChange={(e) => setWeek(e.target.value)}
          whileTap={{ scale: 1.02 }}
          style={{
            width: '100%',
            height: '6px',
            borderRadius: '5px',
            background: 'linear-gradient(90deg, #dbeafe 0%, #fed7aa 100%)',
            outline: 'none',
            WebkitAppearance: 'none',
            appearance: 'none',
            cursor: 'pointer'
          }}
        />
        <style>{`
          input[type='range']::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(245, 158, 11, 0.4);
            border: 2px solid white;
          }
          input[type='range']::-moz-range-thumb {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(245, 158, 11, 0.4);
            border: 2px solid white;
          }
        `}</style>
      </motion.div>

      {/* Image & Info Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px'
        }}
      >
        {/* Image */}
        <motion.div
          key={week}
          initial={{ opacity: 0, rotate: -5 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{
            position: 'relative'
          }}
        >
          <div style={{
            position: 'absolute',
            inset: '-12px',
            background: `radial-gradient(circle, rgba(245, 158, 11, 0.15) 0%, transparent 70%)`,
            borderRadius: '50%',
            filter: 'blur(8px)'
          }} />
          <motion.img
            src={imageSrc}
            alt={sizeName}
            whileHover={{ scale: 1.05 }}
            style={{
              width: '220px',
              height: '220px',
              objectFit: 'cover',
              borderRadius: '20px',
              boxShadow: '0 20px 40px rgba(245, 158, 11, 0.2)',
              border: '3px solid rgba(245, 158, 11, 0.1)',
              position: 'relative',
              zIndex: 1
            }}
          />
        </motion.div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            borderRadius: '16px',
            padding: '24px',
            textAlign: 'center',
            width: '100%',
            maxWidth: '320px'
          }}
        >
          <div style={{
            fontSize: '32px',
            marginBottom: '12px'
          }}>
            {emoji}
          </div>
          <h3 style={{
            fontSize: '20px',
            fontWeight: 700,
            color: '#b45309',
            margin: '0 0 8px',
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            {sizeName}
          </h3>
          <p style={{
            fontSize: '13px',
            color: '#92400e',
            margin: '0',
            lineHeight: '1.5'
          }}>
            Your baby is approximately the size of a {sizeName.toLowerCase()} this week!
          </p>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{
            fontSize: '12px',
            color: '#9ca3af',
            textAlign: 'center',
            paddingTop: '12px',
            borderTop: '1px solid #e5e7eb',
            width: '100%'
          }}
        >
          💡 These are approximate comparisons for fun! For personalized growth tracking, consult your healthcare provider.
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
