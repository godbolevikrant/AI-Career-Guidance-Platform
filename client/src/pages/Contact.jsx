
import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setAlert({ type: "", message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ type: "", message: "" });

    try {
      const response = await api.post("/contact", form);

      setAlert({
        type: "success",
        message:
          response.data.message ||
          "Your message has been submitted successfully.",
      });

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setAlert({
        type: "danger",
        message:
          error.response?.data?.message ||
          "Unable to submit your message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: "bi-envelope-at",
      title: "Email Support",
      detail: "Get help with your questions and feedback.",
      value: "Support through our project team",
    },
    {
      icon: "bi-robot",
      title: "AI Assistance",
      detail: "Learn more about our AI-powered features.",
      value: "CareerPath AI Assistant",
    },
    {
      icon: "bi-clock",
      title: "Availability",
      detail: "Explore our platform whenever you need.",
      value: "Online Platform",
    },
  ];

  const faqs = [
    [
      "How can I get started with CareerPath AI?",
      "Create an account using the registration page and start exploring career guidance, skill analysis and personalized learning roadmaps.",
    ],
    [
      "Can I suggest a new feature?",
      "Absolutely! Use the contact form to share your suggestions and ideas with the project team.",
    ],
    [
      "Does CareerPath AI use local AI?",
      "Yes. The platform is designed to use locally hosted AI models through Ollama for AI-powered career assistance.",
    ],
  ];

  return (
    <main>
      {/* HERO SECTION */}
      <section className="bg-body-tertiary">
        <div className="container py-5">
          <div className="row align-items-center py-lg-4">
            <div className="col-lg-8">
              <span className="badge text-bg-primary rounded-pill px-3 py-2">
                <i className="bi bi-chat-dots me-2"></i>
                WE ARE HERE TO HELP
              </span>

              <h1 className="display-4 fw-bold mt-4">
                Let's Start a
                <span className="text-primary d-block">
                  Conversation.
                </span>
              </h1>

              <p className="lead text-secondary mt-3">
                Have a question, suggestion or feedback?
                We'd love to hear from you. Connect with the CareerPath AI
                project team and let us know how we can help.
              </p>
            </div>

            <div className="col-lg-4 text-center mt-4 mt-lg-0">
              <i className="bi bi-headset display-1 text-primary"></i>
              <h4 className="fw-bold mt-3">How Can We Help?</h4>
              <p className="text-secondary">
                Your feedback helps us make career guidance better.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <span className="badge text-bg-primary px-3 py-2">
            GET IN TOUCH
          </span>
          <h2 className="fw-bold mt-3">We'd Love to Hear From You</h2>
          <p className="text-secondary">
            Choose how you'd like to connect with our platform.
          </p>
        </div>

        <div className="row g-4">
          {contactInfo.map((item) => (
            <div className="col-md-4" key={item.title}>
              <div className="card border-0 shadow-sm rounded-4 p-4 text-center h-100">
                <div className="bg-primary bg-opacity-10 rounded-3 p-3 mx-auto">
                  <i className={`bi ${item.icon} fs-2 text-primary`}></i>
                </div>
                <h5 className="fw-bold mt-3">{item.title}</h5>
                <p className="text-secondary small mb-2">
                  {item.detail}
                </p>
                <span className="fw-semibold text-primary small">
                  {item.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="bg-body-tertiary py-5">
        <div className="container">
          <div className="row g-5 align-items-start">
            <div className="col-lg-5">
              <span className="badge text-bg-primary px-3 py-2">
                CONTACT FORM
              </span>

              <h2 className="display-6 fw-bold mt-3">
                Send Us a Message
              </h2>

              <p className="text-secondary lh-lg mt-3">
                Whether you have questions about career guidance,
                want to suggest improvements or simply want to share
                your experience, we're happy to hear from you.
              </p>

              <div className="mt-4">
                <div className="d-flex gap-3 mb-4">
                  <i className="bi bi-check-circle-fill text-success fs-4"></i>
                  <div>
                    <h6 className="fw-bold mb-1">Share Your Feedback</h6>
                    <p className="text-secondary small mb-0">
                      Help us improve the platform.
                    </p>
                  </div>
                </div>

                <div className="d-flex gap-3 mb-4">
                  <i className="bi bi-lightbulb-fill text-warning fs-4"></i>
                  <div>
                    <h6 className="fw-bold mb-1">Suggest New Ideas</h6>
                    <p className="text-secondary small mb-0">
                      Tell us about features you'd love to see.
                    </p>
                  </div>
                </div>

                <div className="d-flex gap-3">
                  <i className="bi bi-question-circle-fill text-primary fs-4"></i>
                  <div>
                    <h6 className="fw-bold mb-1">Ask Questions</h6>
                    <p className="text-secondary small mb-0">
                      Let us know what you'd like to understand.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="card border-0 shadow rounded-4 p-4 p-md-5">
                <h4 className="fw-bold mb-1">Contact Us</h4>
                <p className="text-secondary small mb-4">
                  Fill in the details below to submit your message.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        className="form-control form-control-lg"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={handleChange}
                        maxLength={100}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        className="form-control form-control-lg"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={handleChange}
                        maxLength={150}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold">
                        Subject
                      </label>
                      <select
                        name="subject"
                        className="form-select form-select-lg"
                        value={form.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select a subject</option>
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Career Guidance">Career Guidance</option>
                        <option value="Technical Support">Technical Support</option>
                        <option value="Feature Suggestion">Feature Suggestion</option>
                        <option value="Feedback">Feedback</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold">
                        Your Message
                      </label>
                      <textarea
                        name="message"
                        className="form-control"
                        rows="5"
                        placeholder="Write your message here..."
                        value={form.message}
                        onChange={handleChange}
                        maxLength={3000}
                        required
                      ></textarea>
                    </div>

                    <div className="col-12">
                      <button
                        type="submit"
                        className="btn btn-primary btn-lg w-100"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2"></span>
                            Submitting...
                          </>
                        ) : (
                          <>
                            Submit Message
                            <i className="bi bi-send-fill ms-2"></i>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </form>

                {alert.message && (
                  <div
                    className={`alert alert-${alert.type} border-0 rounded-3 mt-4 mb-0`}
                    role="alert"
                  >
                    <i
                      className={`bi ${
                        alert.type === "success"
                          ? "bi-check-circle-fill"
                          : "bi-exclamation-triangle-fill"
                      } me-2`}
                    ></i>
                    {alert.message}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <span className="badge text-bg-primary px-3 py-2">
            QUICK HELP
          </span>
          <h2 className="fw-bold display-6 mt-3">
            Frequently Asked Questions
          </h2>
          <p className="text-secondary">
            Some answers to help you get started.
          </p>
        </div>

        <div
          className="accordion mx-auto"
          id="contactFaq"
          style={{ maxWidth: 850 }}
        >
          {faqs.map(([question, answer], index) => (
            <div
              className="accordion-item border-0 shadow-sm rounded-3 overflow-hidden mb-3"
              key={question}
            >
              <h2 className="accordion-header">
                <button
                  className={`accordion-button fw-semibold ${
                    index !== 0 ? "collapsed" : ""
                  }`}
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#contactFaq${index}`}
                >
                  {question}
                </button>
              </h2>

              <div
                id={`contactFaq${index}`}
                className={`accordion-collapse collapse ${
                  index === 0 ? "show" : ""
                }`}
                data-bs-parent="#contactFaq"
              >
                <div className="accordion-body text-secondary lh-lg">
                  {answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="container pb-5">
        <div className="bg-primary text-white text-center rounded-4 p-4 p-md-5 shadow">
          <i className="bi bi-rocket-takeoff display-3"></i>

          <h2 className="fw-bold mt-3">
            Ready to Build Your Future?
          </h2>

          <p
            className="text-white-50 mx-auto mb-4"
            style={{ maxWidth: 550 }}
          >
            Start exploring your strengths, discover career opportunities
            and create your personalized learning roadmap.
          </p>

          <Link
            to="/register"
            className="btn btn-light btn-lg px-4 fw-semibold"
          >
            Get Started Today
            <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      </section>
    </main>
  );
}
