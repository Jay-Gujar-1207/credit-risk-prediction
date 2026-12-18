import { NumberField, SelectField, SegmentedField } from './Field'
import {
  HOME_OWNERSHIP_OPTIONS,
  LOAN_INTENT_OPTIONS,
  LOAN_GRADE_OPTIONS,
  DEFAULT_ON_FILE_OPTIONS,
} from '../constants'

// Short labels for the segmented grade buttons ("Grade A" -> "A").
const GRADE_BUTTONS = LOAN_GRADE_OPTIONS.map((o) => ({ value: o.value, label: o.value }))

function Step({ number, title, text, children }) {
  return (
    <section className="step">
      <div className="step__num">{number}</div>
      <div className="step__body">
        <h3>{title}</h3>
        <p className="step__text">{text}</p>
        <div className="fields">{children}</div>
      </div>
    </section>
  )
}

export default function LoanForm({ formData, loading, onChange, onSubmit, onReset }) {
  return (
    <form className="card form-card" onSubmit={onSubmit} noValidate>
      <Step number="01" title="Applicant" text="Who is borrowing.">
        <NumberField
          id="person_age" label="Age" suffix="yrs" hint="18 to 100"
          min="18" max="100" step="1" placeholder="28"
          value={formData.person_age} onChange={onChange}
        />
        <NumberField
          id="person_income" label="Annual income"
          min="0" step="0.01" placeholder="55000"
          value={formData.person_income} onChange={onChange}
        />
        <SelectField
          id="person_home_ownership" label="Home ownership"
          options={HOME_OWNERSHIP_OPTIONS}
          value={formData.person_home_ownership} onChange={onChange}
        />
        <NumberField
          id="person_emp_length" label="Employment length" suffix="yrs" hint="0 to 60"
          min="0" max="60" step="0.5" placeholder="3"
          value={formData.person_emp_length} onChange={onChange}
        />
      </Step>

      <Step number="02" title="Loan" text="What is being borrowed, and on what terms.">
        <SelectField
          id="loan_intent" label="Purpose"
          options={LOAN_INTENT_OPTIONS}
          value={formData.loan_intent} onChange={onChange}
        />
        <NumberField
          id="loan_amnt" label="Loan amount"
          min="0" step="0.01" placeholder="10000"
          value={formData.loan_amnt} onChange={onChange}
        />
        <NumberField
          id="loan_int_rate" label="Interest rate" suffix="%" hint="0 to 100"
          min="0" max="100" step="0.01" placeholder="11.5"
          value={formData.loan_int_rate} onChange={onChange}
        />
        <SegmentedField
          id="loan_grade" label="Loan grade" wide
          options={GRADE_BUTTONS}
          value={formData.loan_grade} onChange={onChange}
        />
      </Step>

      <Step number="03" title="Credit history" text="What the credit bureau has on file.">
        <SegmentedField
          id="cb_person_default_on_file" label="Previous default on file"
          options={DEFAULT_ON_FILE_OPTIONS}
          value={formData.cb_person_default_on_file} onChange={onChange}
        />
        <NumberField
          id="cb_person_cred_hist_length" label="Credit history length" suffix="yrs" hint="0 to 60"
          min="0" max="60" step="1" placeholder="4"
          value={formData.cb_person_cred_hist_length} onChange={onChange}
        />
      </Step>

      <div className="form-actions">
        <button type="submit" className="btn btn--primary" disabled={loading}>
          {loading ? 'Analyzing...' : 'Assess risk'}
        </button>
        <button type="button" className="btn btn--ghost" onClick={onReset} disabled={loading}>
          Reset
        </button>
      </div>
    </form>
  )
}
