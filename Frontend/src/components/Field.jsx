export function NumberField({ id, label, hint, suffix, value, onChange, ...inputProps }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        <input
          type="number"
          inputMode="decimal"
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          {...inputProps}
        />
        {suffix && <span className="input-suffix">{suffix}</span>}
      </div>
      {hint && <small className="field__hint">{hint}</small>}
    </div>
  )
}

export function SelectField({ id, label, value, onChange, options }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} name={id} value={value} onChange={onChange}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  )
}

// Button group for short option lists (grade A-G, Yes/No).
// Calls onChange with the same { target: { name, value } } shape as a normal input.
export function SegmentedField({ id, label, value, onChange, options, wide = false }) {
  return (
    <div className={`field ${wide ? 'field--wide' : ''}`}>
      <span className="field__label" id={`${id}-label`}>{label}</span>
      <div className="segmented" role="radiogroup" aria-labelledby={`${id}-label`}>
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={value === opt.value}
            className={`segmented__btn ${value === opt.value ? 'is-active' : ''}`}
            onClick={() => onChange({ target: { name: id, value: opt.value } })}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}
