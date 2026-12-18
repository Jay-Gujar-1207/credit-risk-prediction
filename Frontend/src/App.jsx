import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import LoanForm from './components/LoanForm'
import ResultPanel from './components/ResultPanel'
import HistoryTable from './components/HistoryTable'
import { predictRisk, checkApiHealth } from './api'
import { buildPayload, validateForm } from './validate'
import { HISTORY_KEY, initialFormData } from './constants'

const MAX_HISTORY = 100

function loadHistory() {
  try {
    const saved = localStorage.getItem(HISTORY_KEY)
    const parsed = saved ? JSON.parse(saved) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function App() {
  const [formData, setFormData] = useState(initialFormData)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const [apiStatus, setApiStatus] = useState('checking')
  const [history, setHistory] = useState(loadHistory)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleReset = () => {
    setFormData(initialFormData)
    setResult(null)
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const validationError = validateForm(formData)
    if (validationError) {
      setError(validationError)
      setResult(null)
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const data = await predictRisk(buildPayload(formData))
      setResult(data)

      const entry = {
        id: Date.now(),
        timestamp: new Date().toLocaleString(),
        age: formData.person_age,
        income: formData.person_income,
        loanAmount: formData.loan_amnt,
        homeOwnership: formData.person_home_ownership,
        intent: formData.loan_intent,
        grade: formData.loan_grade,
        prediction: data.prediction_label,
        defaultProbability: data.default_probability,
      }
      setHistory((prev) => [entry, ...prev].slice(0, MAX_HISTORY))
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.')
    } finally {
      setLoading(false)
    }
  }

  // Poll the API health endpoint.
  useEffect(() => {
    let isMounted = true

    const check = async () => {
      try {
        await checkApiHealth()
        if (isMounted) setApiStatus('connected')
      } catch {
        if (isMounted) setApiStatus('disconnected')
      }
    }

    check()
    const intervalId = setInterval(check, 30000)
    return () => {
      isMounted = false
      clearInterval(intervalId)
    }
  }, [])

  // Persist history.
  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
    } catch {
      /* storage unavailable (private mode / quota); history stays in memory */
    }
  }, [history])

  return (
    <div className="app">
      <Header apiStatus={apiStatus} />

      <main className="shell">
        <section className="intro">
          <p className="eyebrow">CREDIT RISK ASSESSMENT</p>
          <h1>Check a loan’s default risk.</h1>
          <p className="intro__text">
            Provide the applicant’s financial and loan details for real time risk score and probability of default.
          </p>
        </section>

        <div className="workspace">
          <LoanForm
            formData={formData}
            loading={loading}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />
          <ResultPanel result={result} loading={loading} error={error} />
        </div>

        <HistoryTable history={history} onClear={() => setHistory([])} />
      </main>
    </div>
  )
}

export default App
