const ARC = 'M 20 100 A 80 80 0 0 1 180 100'

// Point on the gauge arc for a 0..1 value, at a given radius.
function arcPoint(t, radius) {
  const angle = Math.PI * t
  return { x: 100 - radius * Math.cos(angle), y: 100 - radius * Math.sin(angle) }
}

function Gauge({ probability, threshold, tone }) {
  const pct = Math.max(0, Math.min(1, probability)) * 100
  const inner = arcPoint(threshold, 68)
  const outer = arcPoint(threshold, 92)

  return (
    <svg className="gauge" viewBox="0 0 200 118" role="img"
      aria-label={`Default probability ${pct.toFixed(1)} percent`}>
      <path d={ARC} className="gauge__track" pathLength="100" />
      <path
        d={ARC}
        className={`gauge__fill gauge__fill--${tone}`}
        pathLength="100"
        strokeDasharray={`${pct} 100`}
      />
      {threshold != null && (
        <line className="gauge__tick" x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} />
      )}
    </svg>
  )
}

export default function ResultPanel({ result, loading, error }) {
  const hasResult = Boolean(result)
  const isHighRisk = result?.prediction === 1
  const tone = !hasResult ? 'idle' : isHighRisk ? 'high' : 'low'
  const probabilityPct = hasResult ? result.default_probability * 100 : 0
  const thresholdPct = hasResult ? result.threshold * 100 : null

  return (
    <aside className="card result-card" aria-live="polite">
      <p className="eyebrow">Assessment</p>

      <div className="gauge-wrap">
        <Gauge
          probability={hasResult ? result.default_probability : 0}
          threshold={hasResult ? result.threshold : null}
          tone={tone}
        />
        <div className="gauge-readout">
          <strong>{hasResult ? `${probabilityPct.toFixed(1)}%` : '--'}</strong>
          <span>chance of default</span>
        </div>
      </div>

      {!hasResult && !loading && !error && (
        <p className="result-hint">Fill in the application and run the assessment to see the result here.</p>
      )}
      {loading && <p className="result-hint">Analyzing application...</p>}
      {error && <p className="result-error" role="alert">{error}</p>}

      {hasResult && (
        <>
          <div className={`verdict verdict--${tone}`}>
            <span className="verdict__label">{result.prediction_label}</span>
            <p>
              {isHighRisk
                ? 'Default probability is at or above the decision threshold.'
                : 'Default probability is below the decision threshold.'}
            </p>
          </div>

          <dl className="metrics">
            <div>
              <dt>Decision threshold</dt>
              <dd>{thresholdPct.toFixed(1)}%</dd>
            </div>
          </dl>
        </>
      )}
    </aside>
  )
}
