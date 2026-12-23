import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Auth({ mode }) {
  const isRegister = mode === "register";
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      if (isRegister) {
        await register(form.name, form.email, form.password);
      } else {
        await login(form.email, form.password);
      }

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to connect. Please check your backend."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="bg-body-tertiary min-vh-100 d-flex align-items-center py-5">
      <div className="container">
        <div className="row justify-content-center align-items-center g-4">

          {/* LEFT INFORMATION SECTION */}
          <div className="col-lg-6 d-none d-lg-block">
            <div className="pe-5">

              <span className="badge text-bg-primary rounded-pill px-3 py-2">
                <i className="bi bi-stars me-2"></i>
                CAREERPATH AI
              </span>

              <h1 className="display-4 fw-bold mt-4">
                Your Future.
                <span className="text-primary d-block">
                  Your Direction.
                </span>
              </h1>

              <p className="lead text-secondary mt-3">
                Take control of your career journey with intelligent
                career guidance, personalized learning roadmaps
                and AI-powered recommendations.
              </p>

              <div className="mt-5">

                {[
                  ["bi-person-check", "Discover Your Strengths", "Understand your skills and interests."],
                  ["bi-signpost-split", "Plan Your Career", "Get personalized learning roadmaps."],
                  ["bi-robot", "Learn with AI", "Get intelligent career assistance."],
                ].map(([icon, title, desc]) => (
                  <div className="d-flex gap-3 mb-4" key={title}>
                    <div className="bg-primary bg-opacity-10 rounded-3 p-3">
                      <i className={`bi ${icon} fs-4 text-primary`}></i>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">{title}</h6>
                      <p className="text-secondary small mb-0">{desc}</p>
                    </div>
                  </div>
                ))}

              </div>

              <div className="mt-4">
                <span className="text-secondary small">
                  <i className="bi bi-cpu text-primary me-2"></i>
                  Powered by locally hosted AI technology
                </span>
              </div>

            </div>
          </div>

          {/* AUTH FORM */}
          <div className="col-lg-5 col-md-8 col-sm-10">

            <div className="card border-0 shadow-lg rounded-4 p-4 p-md-5">

              {/* BRAND */}
              <div className="text-center mb-4">
                <Link
                  to="/"
                  className="text-decoration-none text-dark d-inline-flex align-items-center gap-2"
                >
                  <span className="bg-primary text-white rounded-3 p-2">
                    <i className="bi bi-compass-fill fs-4"></i>
                  </span>
                  <span className="fs-4 fw-bold">
                    CareerPath <span className="text-primary">AI</span>
                  </span>
                </Link>
              </div>

              {/* HEADING */}
              <div className="text-center mb-4">
                <h2 className="fw-bold">
                  {isRegister ? "Create Your Account" : "Welcome Back!"}
                </h2>

                <p className="text-secondary mb-0">
                  {isRegister
                    ? "Start building a career plan that fits you."
                    : "Sign in to continue your career journey."}
                </p>
              </div>

              {/* FORM */}
              <form onSubmit={submit}>

                {isRegister && (
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Full Name
                    </label>

                    <div className="input-group input-group-lg">
                      <span className="input-group-text bg-body-tertiary border-end-0">
                        <i className="bi bi-person text-secondary"></i>
                      </span>

                      <input
                        type="text"
                        className="form-control bg-body-tertiary border-start-0"
                        placeholder="Enter your full name"
                        name="name"
                        value={form.name}
                        onChange={change}
                        required
                      />
                    </div>
                  </div>
                )}

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>

                  <div className="input-group input-group-lg">
                    <span className="input-group-text bg-body-tertiary border-end-0">
                      <i className="bi bi-envelope text-secondary"></i>
                    </span>

                    <input
                      type="email"
                      className="form-control bg-body-tertiary border-start-0"
                      placeholder="Enter your email"
                      name="email"
                      value={form.email}
                      onChange={change}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Password
                  </label>

                  <div className="input-group input-group-lg">
                    <span className="input-group-text bg-body-tertiary border-end-0">
                      <i className="bi bi-lock text-secondary"></i>
                    </span>

                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control bg-body-tertiary border-start-0 border-end-0"
                      placeholder="Enter your password"
                      name="password"
                      minLength={8}
                      value={form.password}
                      onChange={change}
                      required
                    />

                    <button
                      type="button"
                      className="input-group-text bg-body-tertiary border-start-0"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"} text-secondary`}></i>
                    </button>
                  </div>

                  <div className="form-text">
                    Minimum 8 characters.
                  </div>
                </div>

                {error && (
                  <div className="alert alert-danger rounded-3 py-2 small">
                    <i className="bi bi-exclamation-circle me-2"></i>
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="btn btn-primary btn-lg w-100 mt-3"
                >
                  {busy ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Please wait...
                    </>
                  ) : (
                    <>
                      {isRegister ? "Create Account" : "Login to Account"}
                      <i className="bi bi-arrow-right ms-2"></i>
                    </>
                  )}
                </button>

              </form>

              {/* SWITCH AUTH */}
              <div className="text-center mt-4">
                <p className="text-secondary small mb-0">
                  {isRegister
                    ? "Already have an account?"
                    : "New to CareerPath AI?"}

                  <Link
                    to={isRegister ? "/login" : "/register"}
                    className="fw-bold text-primary text-decoration-none ms-1"
                  >
                    {isRegister ? "Login" : "Create Account"}
                  </Link>
                </p>
              </div>

              <hr className="my-4" />

              <div className="text-center">
                <Link to="/" className="text-secondary small text-decoration-none">
                  <i className="bi bi-arrow-left me-2"></i>
                  Back to Home
                </Link>
              </div>

            </div>

           

          </div>
        </div>
      </div>
    </main>
  );
}