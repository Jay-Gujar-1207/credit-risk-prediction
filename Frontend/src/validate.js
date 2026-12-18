// Mirrors the Pydantic constraints in main.py so users get instant feedback.
export function validateForm(form) {
  const required = [
    ['person_age', 'Age'],
    ['person_income', 'Annual income'],
    ['person_emp_length', 'Employment length'],
    ['loan_amnt', 'Loan amount'],
    ['loan_int_rate', 'Interest rate'],
    ['cb_person_cred_hist_length', 'Credit history length'],
  ]
  for (const [key, label] of required) {
    if (String(form[key]).trim() === '') return `${label} is required.`
  }

  const age = Number(form.person_age)
  const income = Number(form.person_income)
  const emp = Number(form.person_emp_length)
  const amount = Number(form.loan_amnt)
  const rate = Number(form.loan_int_rate)
  const hist = Number(form.cb_person_cred_hist_length)

  if (!Number.isInteger(age) || age < 18 || age > 100) return 'Age must be a whole number between 18 and 100.'
  if (!Number.isFinite(income) || income <= 0) return 'Annual income must be greater than 0.'
  if (!Number.isFinite(emp) || emp < 0 || emp > 60) return 'Employment length must be between 0 and 60 years.'
  if (!Number.isFinite(amount) || amount <= 0) return 'Loan amount must be greater than 0.'
  if (!Number.isFinite(rate) || rate < 0 || rate > 100) return 'Interest rate must be between 0 and 100.'
  if (!Number.isInteger(hist) || hist < 0 || hist > 60) return 'Credit history length must be a whole number between 0 and 60 years.'
  return null
}

export function buildPayload(form) {
  return {
    person_age: Number(form.person_age),
    person_income: Number(form.person_income),
    person_home_ownership: form.person_home_ownership,
    person_emp_length: Number(form.person_emp_length),
    loan_intent: form.loan_intent,
    loan_grade: form.loan_grade,
    loan_amnt: Number(form.loan_amnt),
    loan_int_rate: Number(form.loan_int_rate),
    cb_person_default_on_file: form.cb_person_default_on_file,
    cb_person_cred_hist_length: Number(form.cb_person_cred_hist_length),
  }
}
