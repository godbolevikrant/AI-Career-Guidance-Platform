export default function ResultPanel({ title, result, loading, error }) {
  return <section className="card border-0 shadow-sm mt-4"><div className="card-body p-4">
    <h2 className="h5 fw-bold">{title}</h2>
    {loading && <div className="text-secondary"><span className="spinner-border spinner-border-sm me-2" />Generating with local AI…</div>}
    {error && <div className="alert alert-danger">{error}</div>}
    {result && <pre className="ai-result">{result}</pre>}
    {!loading && !error && !result && <p className="text-secondary mb-0">Your AI-generated result will appear here.</p>}
  </div></section>;
}
