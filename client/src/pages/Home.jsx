import { Link } from "react-router-dom";

const features = [
  {
    icon: "bi-person-check",
    title: "Skill Analysis",
    desc: "Analyze your existing skills, discover your strengths and identify skill gaps that need improvement.",
  },
  {
    icon: "bi-compass",
    title: "Career Recommendations",
    desc: "Discover career opportunities based on your interests, abilities, education and professional goals.",
  },
  {
    icon: "bi-signpost-split",
    title: "Learning Roadmaps",
    desc: "Get structured, step-by-step learning plans to help you develop the skills required for your dream career.",
  },
  {
    icon: "bi-chat-square-text",
    title: "Interview Preparation",
    desc: "Practice technical and HR interview questions and improve your confidence before real interviews.",
  },
];

const careers = [
  { icon: "bi-code-slash", title: "Software Developer", desc: "Build applications, websites and software solutions.", category: "Technology" },
  { icon: "bi-bar-chart-line", title: "Data Analyst", desc: "Transform data into meaningful insights and decisions.", category: "Data & Analytics" },
  { icon: "bi-shield-check", title: "Cybersecurity Analyst", desc: "Protect systems, networks and digital information.", category: "Security" },
  { icon: "bi-palette", title: "UI/UX Designer", desc: "Create intuitive and engaging digital experiences.", category: "Design" },
  { icon: "bi-cloud", title: "Cloud Engineer", desc: "Build and manage scalable cloud infrastructure.", category: "Technology" },
  { icon: "bi-robot", title: "AI/ML Engineer", desc: "Develop intelligent systems and machine learning solutions.", category: "Artificial Intelligence" },
];

const steps = [
  {
    number: "01",
    icon: "bi-person-plus",
    title: "Create Your Profile",
    desc: "Tell us about your education, interests, existing skills and career aspirations.",
  },
  {
    number: "02",
    icon: "bi-stars",
    title: "Get AI Insights",
    desc: "Let our local AI analyze your profile and suggest suitable career opportunities.",
  },
  {
    number: "03",
    icon: "bi-rocket-takeoff",
    title: "Follow Your Roadmap",
    desc: "Get a personalized learning plan, improve your skills and prepare for your future.",
  },
];

const benefits = [
  ["bi-person-heart", "Personalized Guidance", "Recommendations based on your individual skills, interests and goals."],
  ["bi-cpu", "Local AI Technology", "AI-powered assistance using locally running AI models."],
  ["bi-map", "Clear Learning Direction", "Practical learning roadmaps that help you understand what to learn next."],
  ["bi-lightning-charge", "Easy to Use", "A simple and intuitive platform designed for students and fresh graduates."],
];

const faqs = [
  ["What is CareerPath AI?", "CareerPath AI is an intelligent career guidance platform that helps students understand their skills, explore career options and build personalized learning roadmaps."],
  ["Is CareerPath AI free to use?", "CareerPath AI is designed around locally running AI technology, helping reduce dependence on paid AI APIs. Availability of features depends on the platform configuration."],
  ["How does the AI recommend careers?", "The AI considers information such as your education, skills, interests and career goals to suggest potentially suitable career paths."],
  ["Can beginners use CareerPath AI?", "Yes. Students, beginners and fresh graduates can use the platform to explore careers, identify skills to develop and plan their learning journey."],
  ["What is a learning roadmap?", "A learning roadmap is a structured sequence of topics, skills and practical activities that helps you work toward a particular career goal."],
];

export default function Home() {
  return (
    <main>

      {/* HERO SECTION */}
      <section className="bg-body-tertiary">
        <div className="container py-5">
          <div className="row align-items-center py-lg-5">

            <div className="col-lg-7 py-4">
              <span className="badge rounded-pill text-bg-primary px-3 py-2 mb-3">
                <i className="bi bi-stars me-2"></i>
                YOUR FUTURE, POWERED BY AI
              </span>

              <h1 className="display-3 fw-bold lh-sm mb-4">
                Discover Your Path.
                <span className="text-primary d-block">
                  Build Your Future.
                </span>
              </h1>

              <p className="lead text-secondary mb-4 pe-lg-5">
                Your career journey deserves more than guesswork.
                Understand your strengths, discover opportunities and
                create a personalized learning roadmap with AI-powered
                career guidance.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <Link to="/register" className="btn btn-primary btn-lg px-4">
                  Start Your Journey <i className="bi bi-arrow-right ms-2"></i>
                </Link>
                <Link to="/login" className="btn btn-outline-dark btn-lg px-4">
                  <i className="bi bi-person-circle me-2"></i>Student Login
                </Link>
              </div>

              <div className="d-flex flex-wrap gap-4 mt-5 text-secondary small">
                <span><i className="bi bi-check-circle-fill text-success me-2"></i>Personalized Guidance</span>
                <span><i className="bi bi-cpu text-primary me-2"></i>Local AI Powered</span>
                <span><i className="bi bi-mortarboard-fill text-primary me-2"></i>Student Friendly</span>
              </div>
            </div>

            <div className="col-lg-5 mt-4 mt-lg-0">
              <div className="card border-0 shadow-lg rounded-4 p-4">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <span className="text-secondary small">YOUR CAREER JOURNEY</span>
                    <h5 className="fw-bold mt-1">Career Overview</h5>
                  </div>
                  <span className="badge text-bg-success">AI Ready</span>
                </div>

                <div className="bg-primary bg-opacity-10 rounded-4 p-4 my-3">
                  <i className="bi bi-rocket-takeoff-fill text-primary fs-1"></i>
                  <h2 className="display-6 fw-bold mt-3">
                    Your next step starts here.
                  </h2>
                  <p className="text-secondary mb-0">
                    Turn your ambition into an actionable career plan.
                  </p>
                </div>

                <h6 className="fw-bold mb-3">Your career toolkit</h6>
                <div className="row g-2 text-center">
                  {[
                    ["bi-lightbulb", "Skills"],
                    ["bi-compass", "Career"],
                    ["bi-map", "Roadmap"],
                    ["bi-chat-dots", "Practice"],
                  ].map(([icon, title]) => (
                    <div className="col-3" key={title}>
                      <div className="bg-body-tertiary rounded-3 py-3">
                        <i className={`bi ${icon} fs-4 text-primary`}></i>
                        <p className="small fw-semibold mb-0 mt-2">{title}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="alert alert-primary mt-4 mb-0 small">
                  <i className="bi bi-stars me-2"></i>
                  Your future starts with one smart decision.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PLATFORM HIGHLIGHTS */}
      <section className="container py-4">
        <div className="row g-3 text-center">
          {[
            ["bi-person-check", "Personalized", "Career Guidance"],
            ["bi-cpu", "AI Powered", "Smart Assistance"],
            ["bi-signpost-2", "Structured", "Learning Roadmaps"],
            ["bi-shield-check", "Local", "AI Processing"],
          ].map(([icon, title, subtitle]) => (
            <div className="col-6 col-lg-3" key={title}>
              <div className="p-3">
                <i className={`bi ${icon} fs-2 text-primary`}></i>
                <h6 className="fw-bold mt-2 mb-1">{title}</h6>
                <p className="text-secondary small mb-0">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <span className="badge text-bg-primary px-3 py-2">OUR FEATURES</span>
          <h2 className="display-6 fw-bold mt-3">Everything You Need to Grow</h2>
          <p className="text-secondary mx-auto" style={{ maxWidth: 650 }}>
            Powerful tools designed to help you understand your potential,
            make informed career decisions and develop the right skills.
          </p>
        </div>

        <div className="row g-4">
          {features.map((item, index) => (
            <div className="col-sm-6 col-lg-3" key={item.title}>
              <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
                <div className="d-flex justify-content-between">
                  <div className="bg-primary bg-opacity-10 rounded-3 p-3">
                    <i className={`bi ${item.icon} fs-3 text-primary`}></i>
                  </div>
                  <span className="text-secondary fw-bold opacity-50">
                    0{index + 1}
                  </span>
                </div>
                <h5 className="fw-bold mt-4">{item.title}</h5>
                <p className="text-secondary small lh-lg mb-0">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-body-tertiary py-5">
        <div className="container py-3">
          <div className="text-center mb-5">
            <span className="badge text-bg-primary px-3 py-2">SIMPLE PROCESS</span>
            <h2 className="display-6 fw-bold mt-3">How CareerPath AI Works</h2>
            <p className="text-secondary">Three simple steps towards a clearer future.</p>
          </div>

          <div className="row g-4">
            {steps.map((step) => (
              <div className="col-md-4" key={step.number}>
                <div className="card border-0 shadow-sm rounded-4 p-4 h-100 text-center">
                  <div className="mx-auto rounded-circle bg-primary bg-opacity-10 p-4">
                    <i className={`bi ${step.icon} fs-1 text-primary`}></i>
                  </div>
                  <span className="text-primary fw-bold mt-3">{step.number}</span>
                  <h5 className="fw-bold mt-2">{step.title}</h5>
                  <p className="text-secondary small mb-0 lh-lg">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER EXPLORATION */}
      <section className="container py-5">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <span className="badge text-bg-primary px-3 py-2">EXPLORE OPPORTUNITIES</span>
            <h2 className="fw-bold mt-3">Explore Popular Career Paths</h2>
            <p className="text-secondary mb-0">
              Discover different career directions and find what inspires you.
            </p>
          </div>
          <Link to="/register" className="btn btn-outline-primary">
            Find Your Career <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>

        <div className="row g-3">
          {careers.map((career) => (
            <div className="col-md-6 col-lg-4" key={career.title}>
              <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-primary bg-opacity-10 rounded-3 p-3">
                    <i className={`bi ${career.icon} fs-3 text-primary`}></i>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">{career.title}</h6>
                    <span className="badge text-bg-light">{career.category}</span>
                  </div>
                </div>
                <p className="text-secondary small mt-3 mb-0">{career.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-body-tertiary py-5">
        <div className="container py-3">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <span className="badge text-bg-primary px-3 py-2">WHY CAREERPATH AI?</span>
              <h2 className="display-6 fw-bold mt-3">
                More Than Career Advice. A Direction for Your Future.
              </h2>
              <p className="text-secondary mt-3 lh-lg">
                Choosing a career can feel overwhelming. We bring career
                exploration, skill development and AI assistance together
                in one convenient platform.
              </p>
              <Link to="/register" className="btn btn-primary mt-2">
                Get Started <i className="bi bi-arrow-right ms-2"></i>
              </Link>
            </div>

            <div className="col-lg-7">
              <div className="row g-3">
                {benefits.map(([icon, title, desc]) => (
                  <div className="col-md-6" key={title}>
                    <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
                      <i className={`bi ${icon} fs-2 text-primary`}></i>
                      <h6 className="fw-bold mt-3">{title}</h6>
                      <p className="text-secondary small mb-0">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI ASSISTANT */}
      <section className="container py-5">
        <div className="card border-0 shadow rounded-4 overflow-hidden">
          <div className="row g-0 align-items-center">
            <div className="col-lg-7 p-4 p-lg-5">
              <span className="badge text-bg-primary px-3 py-2">
                <i className="bi bi-robot me-2"></i>MEET YOUR AI ASSISTANT
              </span>
              <h2 className="fw-bold display-6 mt-3">
                Have Questions About Your Career?
              </h2>
              <p className="text-secondary lh-lg">
                Meet your intelligent career companion. Ask questions about
                career choices, required skills, learning resources and
                professional development. Get helpful guidance whenever
                you need it.
              </p>
              <ul className="list-unstyled text-secondary">
                <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Explore career opportunities</li>
                <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Understand technical skills</li>
                <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Get learning suggestions</li>
              </ul>
              <Link to="/register" className="btn btn-primary mt-2">
                Explore Career Guidance
              </Link>
            </div>
            <div className="col-lg-5 bg-primary text-white p-5 text-center">
              <i className="bi bi-robot display-1"></i>
              <h3 className="fw-bold mt-4">Your Career Companion</h3>
              <p className="text-white-50">
                Ask. Explore. Learn. Grow.
              </p>
              <div className="bg-white bg-opacity-10 rounded-4 p-3 mt-4 text-start">
                <small className="text-white-50">You</small>
                <p className="mb-3">Which career is right for me?</p>
                <small className="text-white-50">CareerPath AI</small>
                <p className="mb-0">Let's explore your interests, skills and goals together!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-body-tertiary py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge text-bg-primary px-3 py-2">FAQ</span>
            <h2 className="fw-bold display-6 mt-3">Frequently Asked Questions</h2>
            <p className="text-secondary">Everything you need to know about CareerPath AI.</p>
          </div>

          <div className="accordion mx-auto" id="faqAccordion" style={{ maxWidth: 850 }}>
            {faqs.map(([question, answer], index) => (
              <div className="accordion-item border-0 shadow-sm mb-3 rounded-3 overflow-hidden" key={question}>
                <h2 className="accordion-header">
                  <button
                    className={`accordion-button fw-semibold ${index !== 0 ? "collapsed" : ""}`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#faq${index}`}
                    aria-expanded={index === 0}
                    aria-controls={`faq${index}`}
                  >
                    {question}
                  </button>
                </h2>
                <div
                  id={`faq${index}`}
                  className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body text-secondary lh-lg">
                    {answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="container py-5">
        <div className="bg-primary text-white rounded-4 p-4 p-md-5 text-center shadow">
          <i className="bi bi-stars display-3"></i>
          <h2 className="display-6 fw-bold mt-3">
            Your Future Starts Today.
          </h2>
          <p className="text-white-50 mx-auto mb-4" style={{ maxWidth: 600 }}>
            Don't let uncertainty hold you back. Discover your strengths,
            explore possibilities and take the first step towards your dream career.
          </p>
          <Link to="/register" className="btn btn-light btn-lg px-4 fw-semibold">
            Create Your Free Account <i className="bi bi-arrow-right ms-2"></i>
          </Link>
          <p className="small text-white-50 mt-3 mb-0">
            Start exploring. Build skills. Shape your future.
          </p>
        </div>
      </section>

    </main>
  );
}