import { useState } from "react";

const defaults = [
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "Data Analyst",
  "AI / ML Engineer",
  "Cybersecurity Analyst",
  "Cloud Engineer",
  "UI / UX Designer",
];

export default function ManageCareers() {
  const [careers, setCareers] = useState(defaults);
  const [name, setName] = useState("");

  const addCareer = (e) => {
    e.preventDefault();

    const careerName = name.trim();

    if (careerName && !careers.includes(careerName)) {
      setCareers([...careers, careerName]);
    }

    setName("");
  };

  const removeCareer = (career) => {
    setCareers(careers.filter((item) => item !== career));
  };

  return (
    <div className="container-fluid py-4">

      {/* HEADER */}
      <div className="mb-4">
        <h1 className="h3 fw-bold mb-1">Manage Career Catalogue</h1>
        <p className="text-secondary mb-0">
          Manage the career options available on CareerPath AI.
        </p>
      </div>

      {/* ADD CAREER */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <h5 className="fw-bold mb-1">
            <i className="bi bi-plus-circle-fill text-primary me-2"></i>
            Add New Career
          </h5>

          <p className="text-secondary small mb-3">
            Enter a career title to add it to the catalogue.
          </p>

          <form onSubmit={addCareer}>
            <div className="row g-2">
              <div className="col-md-9">
                <input
                  type="text"
                  className="form-control form-control-lg"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Software Engineer"
                />
              </div>

              <div className="col-md-3">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100"
                  disabled={!name.trim() || careers.includes(name.trim())}
                >
                  <i className="bi bi-plus-lg me-2"></i>
                  Add Career
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* CAREER LIST */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="card-header bg-white border-0 p-4">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h5 className="fw-bold mb-1">
                <i className="bi bi-briefcase-fill text-primary me-2"></i>
                Career Catalogue
              </h5>
              <p className="text-secondary small mb-0">
                Available career options
              </p>
            </div>

            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 py-2">
              {careers.length} Careers
            </span>
          </div>
        </div>

        <div className="list-group list-group-flush">
          {careers.length > 0 ? (
            careers.map((career, index) => (
              <div
                className="list-group-item px-4 py-3"
                key={career}
              >
                <div className="d-flex justify-content-between align-items-center gap-3">
                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="bg-primary bg-opacity-10 text-primary rounded-3 d-flex align-items-center justify-content-center fw-bold"
                      style={{ width: 42, height: 42 }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div>
                      <h6 className="fw-semibold mb-1">{career}</h6>
                      <span className="text-secondary small">
                        Career option
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => removeCareer(career)}
                  >
                    <i className="bi bi-trash3 me-1"></i>
                    Remove
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-5">
              <i className="bi bi-briefcase display-5 text-secondary opacity-50"></i>
              <h6 className="fw-bold mt-3">No careers available</h6>
              <p className="text-secondary small mb-0">
                Add a new career to get started.
              </p>
            </div>
          )}
        </div>

        <div className="card-footer bg-white border-0 px-4 py-3">
          <span className="text-secondary small">
            Total Careers: <strong className="text-dark">{careers.length}</strong>
          </span>
        </div>
      </div>

      

    </div>
  );
}