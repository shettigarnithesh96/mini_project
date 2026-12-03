const express = require('express');
const app = express();
app.use(express.json());

app.post('/ml/predict', (req, res) => {
  // Deterministic heuristic similar to frontend fallback
  try {
    const body = req.body || {}
    const bpS = Number(body.bpS) || 0
    const bpD = Number(body.bpD) || 0
    const sugar = Number(body.sugar) || 0
    const weight = Number(body.weight) || 0
    const age = Number(body.age) || 0

    let score = 0
    if (bpS > 140) score += 2
    if (bpD > 90) score += 2
    if (sugar > 140) score += 2
    if (weight > 95) score += 1
    if (age > 35) score += 1

    let risk = 'Low'
    if (score >= 4) risk = 'High'
    else if (score >= 2) risk = 'Medium'

    console.log('Received predict payload:', body, '->', risk)
    res.json({ risk })
  } catch (err) {
    console.error('Predict handler error', err)
    res.json({ risk: 'Medium' })
  }
})

app.listen(8080, () => console.log('Mock server running on http://localhost:8080'));
