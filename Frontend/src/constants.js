export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:8000'
).replace(/\/$/, '')

export const HISTORY_KEY = 'creditRiskPredictionHistory'

// Must match the Literal[...] values in the FastAPI LoanApplication model.
export const HOME_OWNERSHIP_OPTIONS = [
  { value: 'RENT', label: 'Rent' },
  { value: 'MORTGAGE', label: 'Mortgage' },
  { value: 'OWN', label: 'Own' },
  { value: 'OTHER', label: 'Other' },
]

export const LOAN_INTENT_OPTIONS = [
  { value: 'PERSONAL', label: 'Personal' },
  { value: 'EDUCATION', label: 'Education' },
  { value: 'MEDICAL', label: 'Medical' },
  { value: 'VENTURE', label: 'Venture' },
  { value: 'HOMEIMPROVEMENT', label: 'Home improvement' },
  { value: 'DEBTCONSOLIDATION', label: 'Debt consolidation' },
]

export const LOAN_GRADE_OPTIONS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((g) => ({
  value: g,
  label: `Grade ${g}`,
}))

export const DEFAULT_ON_FILE_OPTIONS = [
  { value: 'N', label: 'No' },
  { value: 'Y', label: 'Yes' },
]

export const initialFormData = {
  person_age: '',
  person_income: '',
  person_home_ownership: 'RENT',
  person_emp_length: '',
  loan_intent: 'PERSONAL',
  loan_grade: 'B',
  loan_amnt: '',
  loan_int_rate: '',
  cb_person_default_on_file: 'N',
  cb_person_cred_hist_length: '',
}
