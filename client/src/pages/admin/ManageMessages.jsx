
import { useEffect, useState } from "react";
import api from "../../services/api";

export default function ManageMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const response = await api.get("/admin/messages");
      setMessages(response.data.messages || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to load contact messages."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <span className="badge text-bg-primary rounded-pill px-3 py-2">
            <i className="bi bi-envelope me-2"></i>
            ADMINISTRATION
          </span>
          <h1 className="h2 fw-bold mt-3">Contact Messages</h1>
          <p className="text-secondary mb-0">
            View messages submitted by CareerPath AI visitors.
          </p>
        </div>

        <button
          className="btn btn-outline-primary"
          onClick={fetchMessages}
          disabled={loading}
        >
          <i className="bi bi-arrow-clockwise me-2"></i>
          Refresh
        </button>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <div className="text-secondary small">Total Messages</div>
              <div className="display-6 fw-bold">{messages.length}</div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <div className="text-secondary small">Unread Messages</div>
              <div className="display-6 fw-bold text-primary">
                {messages.filter((m) => m.status === "unread").length}
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <div className="text-secondary small">Read Messages</div>
              <div className="display-6 fw-bold text-success">
                {messages.filter((m) => m.status === "read").length}
              </div>
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <h2 className="h5 fw-bold mb-3">All Messages</h2>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary"></div>
              <p className="text-secondary mt-2">Loading messages...</p>
            </div>
          ) : messages.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-inbox display-3 text-secondary"></i>
              <h5 className="fw-bold mt-3">No messages yet</h5>
              <p className="text-secondary mb-0">
                Contact form submissions will appear here.
              </p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Sender</th>
                    <th>Subject</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {messages.map((message) => (
                    <tr key={message._id}>
                      <td>
                        <div className="fw-semibold">{message.name}</div>
                        <div className="text-secondary small">
                          {message.email}
                        </div>
                      </td>

                      <td>{message.subject}</td>

                      <td className="text-nowrap">
                        {new Date(message.createdAt).toLocaleDateString()}
                      </td>

                      <td>
                        <span
                          className={`badge ${
                            message.status === "read"
                              ? "text-bg-success"
                              : "text-bg-warning"
                          }`}
                        >
                          {message.status || "unread"}
                        </span>
                      </td>

                      <td>
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => setSelectedMessage(message)}
                          data-bs-toggle="modal"
                          data-bs-target="#messageModal"
                        >
                          <i className="bi bi-eye me-1"></i>
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* MESSAGE MODAL */}
      <div
        className="modal fade"
        id="messageModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 rounded-4">
            <div className="modal-header">
              <h5 className="modal-title fw-bold">Message Details</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              {selectedMessage && (
                <>
                  <p className="mb-2">
                    <strong>Name:</strong> {selectedMessage.name}
                  </p>

                  <p className="mb-2">
                    <strong>Email:</strong>{" "}
                    <a href={`mailto:${selectedMessage.email}`}>
                      {selectedMessage.email}
                    </a>
                  </p>

                  <p className="mb-2">
                    <strong>Subject:</strong> {selectedMessage.subject}
                  </p>

                  <p className="mb-2">
                    <strong>Date:</strong>{" "}
                    {new Date(selectedMessage.createdAt).toLocaleString()}
                  </p>

                  <hr />

                  <h6 className="fw-bold">Message</h6>
                  <p className="text-secondary text-break mb-0">
                    {selectedMessage.message}
                  </p>
                </>
              )}
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
