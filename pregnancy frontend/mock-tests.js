// mock-tests.js
// Sends deterministic test cases to the mock server at /ml/predict
// Exit code 0 on all pass, 1 if any fail.

const TESTS = [
  {
    name: 'High risk - very high BP and sugar, older age, high weight',
    input: { bpS: 150, bpD: 95, sugar: 160, weight: 100, age: 38 },
    expect: 'High'
  },
  {
    name: 'Low risk - normal vitals',
    input: { bpS: 120, bpD: 78, sugar: 95, weight: 65, age: 28 },
    expect: 'Low'
  },
  {
    name: 'High risk - both BP systolic and diastolic elevated',
    input: { bpS: 145, bpD: 92, sugar: 120, weight: 80, age: 33 },
    expect: 'High'
  },
  {
    name: 'Medium risk - elevated sugar and slightly high weight',
    input: { bpS: 128, bpD: 86, sugar: 150, weight: 96, age: 30 },
    expect: 'Medium'
  },
  {
    name: 'Low risk - minimal inputs',
    input: { bpS: 0, bpD: 0, sugar: 0, weight: 0, age: 0 },
    expect: 'Low'
  }
]

async function run() {
  if (typeof fetch !== 'function') {
    console.error('This script requires Node v18+ (global fetch).')
    process.exit(2)
  }

  const url = 'http://localhost:8080/ml/predict'
  let allPass = true

  for (const t of TESTS) {
    try {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(t.input) })
      const data = await res.json()
      const got = data?.risk
      const pass = got === t.expect
      console.log(`${pass ? 'PASS' : 'FAIL'} - ${t.name}: expected=${t.expect} got=${got}`)
      if (!pass) allPass = false
    } catch (err) {
      console.error('ERROR contacting mock server:', err.message || err)
      process.exit(3)
    }
  }

  if (allPass) {
    console.log('\nAll tests passed ✅')
    process.exit(0)
  } else {
    console.error('\nSome tests failed ❌')
    process.exit(1)
  }
}

run()
