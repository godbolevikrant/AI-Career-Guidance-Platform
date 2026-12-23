import { useEffect, useState } from "react";
import api from "../../services/api";

export default function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/admin/students")
      .then(({ data }) => setStudents(data.students || []))
      .catch((e) =>
        setError(e.response?.data?.message || "Admin access required.")
      );
  }, []);

  return (
    <div className="container-fluid py-4">

      <div className="mb-4">
        <h1 className="h3 fw-bold mb-1">Manage Students</h1>
        <p className="text-secondary mb-0">
          View and manage registered students.
        </p>
      </div>

      {error && (
        <div className="alert alert-danger border-0 rounded-3">
          <i className="bi bi-exclamation-circle-fill me-2"></i>
          {error}
        </div>
      )}

      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="card-header bg-white border-0 p-4">
          <h5 className="fw-bold mb-1">
            <i className="bi bi-people-fill text-primary me-2"></i>
            Student Directory
          </h5>
          <p className="text-secondary small mb-0">
            List of all registered students
          </p>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="px-4 py-3">#</th>
                <th className="py-3">Student Name</th>
                <th className="py-3">Email Address</th>
                <th className="py-3">Registration Date</th>
              </tr>
            </thead>

            <tbody>
              {students.length > 0 ? (
                students.map((s, index) => (
                  <tr key={s._id}>
                    <td className="px-4 text-secondary">
                      {index + 1}
                    </td>

                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center fw-bold"
                          style={{ width: 38, height: 38 }}>
                          {s.name?.charAt(0).toUpperCase()}
                        </div>
                        <span className="fw-semibold">{s.name}</span>
                      </div>
                    </td>

                    <td className="text-secondary">
                      <i className="bi bi-envelope me-2"></i>
                      {s.email}
                    </td>

                    <td>
                      <span className="badge bg-light text-dark border px-3 py-2">
                        <i className="bi bi-calendar3 me-2 text-primary"></i>
                        {s.createdAt
                          ? new Date(s.createdAt).toLocaleDateString()
                          : "N/A"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-5">
                    <i className="bi bi-people display-5 text-secondary opacity-50"></i>
                    <h6 className="fw-bold mt-3">No students found</h6>
                    <p className="text-secondary small mb-0">
                      Registered students will appear here.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="card-footer bg-white border-0 px-4 py-3">
          <span className="text-secondary small">
            Total Students: <strong className="text-dark">{students.length}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}