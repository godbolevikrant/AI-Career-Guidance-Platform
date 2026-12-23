import { Link } from "react-router-dom";

const values = [
  {
    icon: "bi-person-check",
    title: "Personalized Guidance",
    desc: "Get career suggestions based on your educational background, interests, strengths and self-reported skills.",
  },
  {
    icon: "bi-lightbulb",
    title: "Practical Learning",
    desc: "Convert your career ambitions into achievable learning steps, skill development activities and practical projects.",
  },
  {
    icon: "bi-shield-lock",
    title: "Privacy Focused",
    desc: "Use locally hosted AI models through Ollama to process AI requests on your own machine.",
  },
];

const services = [
  {
    icon: "bi-graph-up-arrow",
    title: "Skill Analysis",
    desc: "Understand your current skills, recognize strengths and identify areas where you can improve.",
  },
  {
    icon: "bi-compass",
    title: "Career Exploration",
    desc: "Explore different career opportunities and understand the skills and knowledge they require.",
  },
  {
    icon: "bi-map",
    title: "Learning Roadmaps",
    desc: "Follow structured learning paths with topics, resources and practical project suggestions.",
  },
  {
    icon: "bi-chat-square-text",
    title: "Interview Preparation",
    desc: "Improve your interview readiness with technical and HR interview practice.",
  },
];

export default function About() {
  return (
    <main>

      {/* HERO SECTION */}
      <section className="bg-body-tertiary">
        <div className="container py-5">
          <div className="row align-items-center py-lg-4">
            <div className="col-lg-8">
              <span className="badge text-bg-primary px-3 py-2 rounded-pill">
                <i className="bi bi-stars me-2"></i>
                ABOUT CAREERPATH AI
              </span>

              <h1 className="display-4 fw-bold mt-4">
                Your Career Journey.
                <span className="text-primary d-block">
                  Our Intelligent Guidance.
                </span>
              </h1>

              <p className="lead text-secondary mt-3">
                CareerPath AI is designed to help students make informed
                career decisions, discover their potential and build a
                clear direction towards their professional future.
              </p>

              <Link to="/register" className="btn btn-primary btn-lg mt-3">
                Start Your Journey
                <i className="bi bi-arrow-right ms-2"></i>
              </Link>
            </div>

            <div className="col-lg-4 mt-4 mt-lg-0">
              <div className="card border-0 shadow rounded-4 p-4 text-center">
                <i className="bi bi-mortarboard-fill display-1 text-primary"></i>
                <h4 className="fw-bold mt-3">Learn. Explore. Achieve.</h4>
                <p className="text-secondary mb-0">
                  Helping students take confident steps towards their careers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="container py-5">
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <span className="badge text-bg-primary px-3 py-2">
              OUR PURPOSE
            </span>
            <h2 className="fw-bold display-6 mt-3">
              Making Career Planning Simpler and Smarter
            </h2>
            <p className="text-secondary lh-lg mt-3">
              Choosing the right career can be challenging, especially
              when students are unsure about their strengths, available
              opportunities or the skills required to achieve their goals.
            </p>
            <p className="text-secondary lh-lg">
              CareerPath AI brings career exploration, skill analysis,
              personalized learning roadmaps and AI-powered assistance
              together in one platform.
            </p>
            <p className="text-secondary lh-lg mb-0">
              Our goal is to make career guidance more accessible,
              understandable and practical for students and fresh graduates.
            </p>
          </div>

          <div className="col-lg-6">
            <div className="bg-primary bg-opacity-10 rounded-4 p-4 p-lg-5">
              <div className="row g-3">
                {[
                  ["bi-person-check", "Know Yourself"],
                  ["bi-search", "Explore Careers"],
                  ["bi-book", "Develop Skills"],
                  ["bi-rocket-takeoff", "Achieve Goals"],
                ].map(([icon, title]) => (
                  <div className="col-6" key={title}>
                    <div className="bg-white rounded-4 p-4 h-100 shadow-sm text-center">
                      <i className={`bi ${icon} fs-1 text-primary`}></i>
                      <h6 className="fw-bold mt-3 mb-0">{title}</h6>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-body-tertiary py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card border-0 shadow-sm rounded-4 p-4 p-lg-5 h-100">
                <div className="bg-primary bg-opacity-10 rounded-3 p-3 d-inline-flex align-self-start">
                  <i className="bi bi-bullseye fs-2 text-primary"></i>
                </div>
                <h3 className="fw-bold mt-4">Our Mission</h3>
                <p className="text-secondary lh-lg mb-0">
                  To empower students with accessible AI-powered career
                  guidance, helping them understand their abilities,
                  identify skill gaps and create practical learning plans
                  for their professional growth.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card border-0 shadow-sm rounded-4 p-4 p-lg-5 h-100">
                <div className="bg-success bg-opacity-10 rounded-3 p-3 d-inline-flex align-self-start">
                  <i className="bi bi-eye fs-2 text-success"></i>
                </div>
                <h3 className="fw-bold mt-4">Our Vision</h3>
                <p className="text-secondary lh-lg mb-0">
                  To create a future where every student has access to
                  meaningful career insights, personalized learning
                  opportunities and the confidence to pursue their
                  professional ambitions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <span className="badge text-bg-primary px-3 py-2">OUR VALUES</span>
          <h2 className="display-6 fw-bold mt-3">
            What Makes Us Different?
          </h2>
          <p className="text-secondary mx-auto" style={{ maxWidth: 600 }}>
            We believe career guidance should be personal, practical
            and accessible.
          </p>
        </div>

        <div className="row g-4">
          {values.map((item) => (
            <div className="col-md-4" key={item.title}>
              <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
                <div className="bg-primary bg-opacity-10 rounded-3 p-3 d-inline-flex align-self-start">
                  <i className={`bi ${item.icon} fs-2 text-primary`}></i>
                </div>
                <h5 className="fw-bold mt-4">{item.title}</h5>
                <p className="text-secondary lh-lg mb-0">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="bg-body-tertiary py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge text-bg-primary px-3 py-2">
              OUR CAPABILITIES
            </span>
            <h2 className="display-6 fw-bold mt-3">
              Everything in One Platform
            </h2>
            <p className="text-secondary">
              Tools to help you move forward at every stage of your career journey.
            </p>
          </div>

          <div className="row g-4">
            {services.map((item) => (
              <div className="col-sm-6 col-lg-3" key={item.title}>
                <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
                  <i className={`bi ${item.icon} fs-1 text-primary`}></i>
                  <h5 className="fw-bold mt-3">{item.title}</h5>
                  <p className="text-secondary small lh-lg mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="container py-5">
        <div className="card border-0 shadow-sm rounded-4 p-4 p-lg-5">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="badge text-bg-success px-3 py-2">
                <i className="bi bi-cpu me-2"></i>
                OUR TECHNOLOGY
              </span>
              <h2 className="fw-bold mt-3">
                Intelligent Guidance with Local AI
              </h2>
              <p className="text-secondary lh-lg">
                CareerPath AI uses locally hosted AI models through Ollama
                to generate career insights, learning suggestions and
                personalized guidance.
              </p>
              <p className="text-secondary lh-lg mb-0">
                This architecture can reduce dependence on external paid
                AI APIs and allows AI inference to run on your own machine.
                Actual privacy depends on how the application stores and
                handles user information.
              </p>
            </div>

            <div className="col-lg-5">
              <div className="bg-body-tertiary rounded-4 p-4 text-center">
                <i className="bi bi-robot display-1 text-primary"></i>
                <h4 className="fw-bold mt-3">Ollama + AI</h4>
                <p className="text-secondary small mb-0">
                  Locally hosted language models for intelligent career assistance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="container pb-5">
        <div className="alert alert-info border-0 rounded-4 p-4 mb-0">
          <h6 className="fw-bold">
            <i className="bi bi-info-circle-fill me-2"></i>
            Important Information
          </h6>
          <p className="small mb-0">
            CareerPath AI provides educational and informational career
            guidance. AI-generated recommendations are suggestions, not
            guarantees of employment or professional success. Students
            should combine these insights with independent research,
            practical experience and advice from qualified mentors.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="container pb-5">
        <div className="bg-primary text-white rounded-4 p-4 p-md-5 text-center shadow">
          <i className="bi bi-stars display-3"></i>
          <h2 className="display-6 fw-bold mt-3">
            Ready to Discover Your Potential?
          </h2>
          <p className="text-white-50 mx-auto mb-4" style={{ maxWidth: 600 }}>
            Take control of your career journey. Explore your strengths,
            discover opportunities and start building your future today.
          </p>
          <Link to="/register" className="btn btn-light btn-lg px-4 fw-semibold">
            Get Started Today <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      </section>

    </main>
  );
}