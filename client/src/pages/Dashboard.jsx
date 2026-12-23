import { useState } from "react";
import api from "../services/api";
import ResultPanel from "../components/ResultPanel";
import { useAuth } from "../context/AuthContext";
export default function Dashboard() {
  const { user } = useAuth();
  const [kind, setKind] = useState("career");
  const [career, setCareer] = useState("Full Stack Developer");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const run = async () => {
    setLoading(true);
    setError("");
    setResult("");
    try {
      const endpoint =
        kind === "career"
          ? "/ai/career"
          : kind === "roadmap"
            ? "/ai/roadmap"
            : "/ai/interview";
      const body =
        kind === "career"
          ? {}
          : kind === "roadmap"
            ? { career, duration: "12 weeks" }
            : { role: career, difficulty: "Intermediate", count: 8 };
      const { data } = await api.post(endpoint, body);
      setResult(data.result);
    } catch (e) {
      setError(
        e.response?.data?.message ||
          "AI request failed. Check Ollama and the backend.",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="container py-5">
      <div className="mb-4">
        <span className="eyebrow">STUDENT WORKSPACE</span>
        <h1 className="h2 fw-bold mt-2">Welcome, {user?.name}</h1>
        <p className="text-secondary">
          Your career development starts with one useful next step.
        </p>
      </div>
      
      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <h2 className="h5 fw-bold">Your AI career assistant</h2>
          <div className="row g-3 align-items-end">
            <div className="col-md-4">
              <label className="form-label">What do you need?</label>
              <select
                className="form-select"
                value={kind}
                onChange={(e) => setKind(e.target.value)}
              >
                <option value="career">Career recommendations</option>
                <option value="roadmap">Learning roadmap</option>
                <option value="interview">Interview questions</option>
              </select>
            </div>
            <div className="col-md-5">
              <label className="form-label">Career / target role</label>
              <input
                className="form-control"
                value={career}
                onChange={(e) => setCareer(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <button
                className="btn btn-primary w-100"
                onClick={run}
                disabled={loading}
              >
                {loading ? "Generating…" : "Generate with AI"}
              </button>
            </div>
          </div>
          <p className="small text-secondary mt-3 mb-0">
            For personalized recommendations, complete your student profile
            first.
          </p>
        </div>
      </div>
      <ResultPanel
        title="AI result"
        result={result}
        loading={loading}
        error={error}
      />
    </div>
  );
}
