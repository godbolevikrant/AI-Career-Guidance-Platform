export default function Footer() {
  return (
    <footer className="bg-dark text-light mt-5">
      <div className="container py-5">
        <div className="row g-4">

          {/* Brand */}
          <div className="col-lg-5 col-md-6">
            <h3 className="fw-bold mb-3">
              <i className="bi bi-compass-fill text-primary me-2"></i>
              CareerPath <span className="text-primary">AI</span>
            </h3>

            <p className="text-secondary pe-lg-5">
              Discover your potential, explore opportunities, and
              build your future with intelligent AI-powered career guidance.
            </p>

            <span className="badge rounded-pill bg-primary bg-opacity-25 text-info px-3 py-2">
              <i className="bi bi-cpu me-2"></i>
              Powered by Local AI
            </span>
          </div>

          {/* Quick Links */}
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="/" className="text-secondary text-decoration-none">Home</a></li>
              <li className="mb-2"><a href="/about" className="text-secondary text-decoration-none">About Us</a></li>
              <li className="mb-2"><a href="/login" className="text-secondary text-decoration-none">Login</a></li>
              <li className="mb-2"><a href="/contact" className="text-secondary text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Features */}
          <div className="col-lg-4 col-md-6">
            <h6 className="fw-bold mb-3">Our Features</h6>
            <ul className="list-unstyled text-secondary">
              <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2"></i>AI Career Guidance</li>
              <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2"></i>Personalized Roadmaps</li>
              <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2"></i>Skill Development</li>
              <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2"></i>Career Recommendations</li>
            </ul>
          </div>

        </div>

        <hr className="border-secondary my-4" />

        {/* Copyright */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <p className="text-secondary small mb-0">
            © {new Date().getFullYear()} CareerPath AI. All rights reserved.
          </p>

          <p className="text-secondary small mb-0">
            Made by
            Vikrant Godbole.
          </p>
        </div>
      </div>
    </footer>
  );
}