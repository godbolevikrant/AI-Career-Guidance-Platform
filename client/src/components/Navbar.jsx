
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  const isAdmin = user?.role === "admin";
  const isStudent = user?.role === "student";

  return (
    <nav className="navbar navbar-expand-lg navbar-dark app-nav">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          ✦ CareerPath AI
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
          aria-controls="nav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="nav">
          <div className="navbar-nav ms-auto align-items-lg-center gap-lg-2">

            {/* COMMON LINKS */}
            <NavLink className="nav-link" to="/">
              Home
            </NavLink>

            <NavLink className="nav-link" to="/about">
              About
            </NavLink>

            <NavLink className="nav-link" to="/contact">
              Contact
            </NavLink>

            {user ? (
              <>
                {/* STUDENT LINKS */}
                {isStudent && (
                  <>
                    <NavLink className="nav-link" to="/dashboard">
                      Dashboard
                    </NavLink>

                    <NavLink className="nav-link" to="/profile">
                      Profile
                    </NavLink>

                    <NavLink className="nav-link" to="/skills">
                      Skills
                    </NavLink>

                    <NavLink className="nav-link" to="/roadmap">
                      Roadmap
                    </NavLink>

                    <NavLink className="nav-link" to="/progress">
                      Progress
                    </NavLink>

                    <NavLink className="nav-link" to="/interview">
                      Interview
                    </NavLink>

                    <NavLink className="nav-link" to="/chat">
                      AI Chat
                    </NavLink>
                  </>
                )}

                {/* ADMIN LINKS */}
                {isAdmin && (
                  <>
                    <NavLink className="nav-link" to="/admin">
                      Admin
                    </NavLink>

                    <NavLink className="nav-link" to="/admin/students">
                      Students
                    </NavLink>

                    

                    <NavLink className="nav-link" to="/admin/messages">
                      Messages
                    </NavLink>
                  </>
                )}

                {/* LOGOUT */}
                <button
                  className="btn btn-sm btn-outline-light ms-lg-2"
                  onClick={logout}
                >
                  <i className="bi bi-box-arrow-right me-1"></i>
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink className="nav-link" to="/login">
                  Login
                </NavLink>

                <Link
                  className="btn btn-light btn-sm ms-lg-2"
                  to="/register"
                >
                  Get started
                </Link>
              </>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
}
