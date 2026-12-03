// Minimal local medication database with pregnancy safety categories
// category: 'safe' | 'caution' | 'avoid'
const MEDICATIONS = [
  { name: 'paracetamol', display: 'Paracetamol (acetaminophen)', category: 'safe', note: 'Commonly used for pain/fever in pregnancy.' },
  { name: 'ibuprofen', display: 'Ibuprofen', category: 'avoid', note: 'NSAIDs generally avoided in 3rd trimester.' },
  { name: 'aspirin', display: 'Aspirin', category: 'caution', note: 'Low-dose aspirin can be used under medical guidance.' },
  { name: 'amoxicillin', display: 'Amoxicillin', category: 'safe', note: 'Common antibiotic considered safe when needed.' },
  { name: 'ondansetron', display: 'Ondansetron', category: 'caution', note: 'Used for nausea; discuss with your provider.' },
  { name: 'warfarin', display: 'Warfarin', category: 'avoid', note: 'Anticoagulant generally avoided in pregnancy.' },
  { name: 'metformin', display: 'Metformin', category: 'caution', note: 'Use for gestational diabetes under guidance.' },
  { name: 'loperamide', display: 'Loperamide', category: 'caution', note: 'Antidiarrheal — consult provider.' }
]

export default MEDICATIONS
