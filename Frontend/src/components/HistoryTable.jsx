const INTENT_LABELS = {
  EDUCATION: 'Education',
  MEDICAL: 'Medical',
  VENTURE: 'Venture',
  PERSONAL: 'Personal',
  DEBTCONSOLIDATION: 'Debt consolidation',
  HOMEIMPROVEMENT: 'Home improvement',
}

const HOME_OWNERSHIP_LABELS = {
  RENT: 'Rent',
  MORTGAGE: 'Mortgage',
  OWN: 'Own',
  OTHER: 'Other',
}

const money = (value) =>
  Number(value).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  })

export default function HistoryTable({ history, onClear }) {
  const highRisk = history.filter((e) => e.prediction === 'High Risk').length
  const lowRisk = history.filter((e) => e.prediction === 'Low Risk').length

  return (
    <section className="card history-card">
      <div className="history-head">
        <div>
          <p className="eyebrow">History</p>
          <h2>Past assessments</h2>
        </div>

        <div className="history-tools">
          <ul className="tally">
            <li><strong>{history.length}</strong> total</li>
            <li className="tally__high"><strong>{highRisk}</strong> high</li>
            <li className="tally__low"><strong>{lowRisk}</strong> low</li>
          </ul>
          <button type="button" className="btn btn--ghost btn--small" onClick={onClear} disabled={history.length === 0}>
            Clear
          </button>
        </div>
      </div>

      {history.length === 0 ? (
        <p className="history-empty">Nothing here yet. Assessments you run are saved in this browser.</p>
      ) : (
        <div className="table-scroll">
          <table className="history-table">
            <thead>
              <tr>
                <th>When</th>
                <th>Age</th>
                <th>Income</th>
                <th>Loan</th>
                <th>Home ownership</th>
                <th>Purpose</th>
                <th>Grade</th>
                <th>Result</th>
                <th className="num">Probability</th>
              </tr>
            </thead>
            <tbody>
              {history.map((entry) => (
                <tr key={entry.id}>
                  <td>{entry.timestamp}</td>
                  <td>{entry.age}</td>
                  <td>{money(entry.income)}</td>
                  <td>{money(entry.loanAmount)}</td>
                  <td>{HOME_OWNERSHIP_LABELS[entry.homeOwnership] ?? entry.homeOwnership ?? '--'}</td>
                  <td>{INTENT_LABELS[entry.intent] ?? entry.intent}</td>
                  <td>{entry.grade}</td>
                  <td>
                    <span className={`tag ${entry.prediction === 'High Risk' ? 'tag--high' : 'tag--low'}`}>
                      {entry.prediction}
                    </span>
                  </td>
                  <td className="num">{(entry.defaultProbability * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
