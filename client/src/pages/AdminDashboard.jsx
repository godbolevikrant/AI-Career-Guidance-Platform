
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      api.get("/admin/overview"),
      api.get("/admin/students"),
    ])
      .then(([a, b]) => {
        setStats(a.data.stats);
        setStudents(b.data.students || []);
      })
      .catch((e) =>
        setError(
          e.response?.data?.message || "Admin access is required."
        )
      );
  }, []);

  const adminLinks = [
    {
      title: "Manage Students",
      description: "View registered student accounts.",
      icon: "bi-people",
      path: "/admin/students",
    },
    {
      title: "Manage Careers",
      description: "Manage career information.",
      icon: "bi-briefcase",
      path: "/admin/careers",
    },
    {
      title: "Contact Messages",
      description: "View messages submitted through the contact form.",
      icon: "bi-envelope",
      path: "/admin/messages",
    },
  ];

  return (
    <div className="container py-5">
      <span className="badge text-bg-primary rounded-pill px-3 py-2">
        <i className="bi bi-shield-check me-2"></i>
        ADMINISTRATION
      </span>

      <h1 className="h2 fw-bold mt-3">Admin Dashboard</h1>
      <p className="text-secondary">
        Manage students, careers and platform messages.
      </p>

      {error && (
        <div className="alert alert-danger mt-3">{error}</div>
      )}

      {/* STATISTICS */}
      {stats && (
        <div className="row g-3 mt-3">
          {Object.entries(stats).map(([key, value]) => (
            <div className="col-6 col-lg-3" key={key}>
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body p-4">
                  <div className="text-secondary small text-capitalize">
                    {key.replace(/([A-Z])/g, " $1")}
                  </div>
                  <div className="display-6 fw-bold mt-2">
                    {value}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADMIN NAVIGATION */}
      <h2 className="h5 fw-bold mt-5 mb-3">
        Administration
      </h2>

      <div className="row g-3">
        {adminLinks.map((item) => (
          <div className="col-md-4" key={item.path}>
            <Link
              to={item.path}
              className="card border-0 shadow-sm rounded-4 h-100 text-decoration-none text-body"
            >
              <div className="card-body p-4">
                <div className="bg-primary bg-opacity-10 rounded-3 p-3 d-inline-block">
                  <i className={`bi ${item.icon} fs-3 text-primary`}></i>
                </div>

                <h5 className="fw-bold mt-3">{item.title}</h5>

                <p className="text-secondary small mb-0">
                  {item.description}
                </p>

                <div className="text-primary fw-semibold small mt-3">
                  Open section
                  <i className="bi bi-arrow-right ms-2"></i>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* STUDENTS TABLE */}
      <div className="card border-0 shadow-sm rounded-4 mt-5">
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
            <div>
              <h2 className="h5 fw-bold mb-1">
                Registered Students
              </h2>
              <p className="text-secondary small mb-0">
                Recently registered student accounts.
              </p>
            </div>

            <Link
              to="/admin/students"
              className="btn btn-outline-primary btn-sm"
            >
              View All
              <i className="bi bi-arrow-right ms-2"></i>
            </Link>
          </div>

          <div className="table-responsive">
            <table className="table align-middle">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Joined</th>
                </tr>
              </thead>

              <tbody>
                {students.length > 0 ? (
                  students.map((student) => (
                    <tr key={student._id}>
                      <td className="fw-semibold">
                        {student.name}
                      </td>
                      <td>{student.email}</td>
                      <td>
                        {new Date(
                          student.createdAt
                        ).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="text-center text-secondary py-4">
                      No students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
