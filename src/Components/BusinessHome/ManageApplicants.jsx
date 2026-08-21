import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import BusinessNavbar from "../BusinessHome/BusinessNavbar.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import { apiFetch } from "../../api.js";

function ManageApplicants() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [applicantData, setApplicantData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(
    typeof window !== "undefined" && document.body.classList.contains("dark-mode")
  );

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [applicants, setApplicants] = useState([]);
  const [applicantsLoading, setApplicantsLoading] = useState(false);
  const [applicantsError, setApplicantsError] = useState(null);

  // Edit modal state
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({
    title: '',
    location: '',
    description: '',
    skills: '',
    salary: ''
  });
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState(null);
  const [editSuccess, setEditSuccess] = useState(null);

  // Delete state
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState(null);
  const [deleteSuccess, setDeleteSuccess] = useState(null);
  const [chatError, setChatError] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  // Dark mode observer
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.body.classList.contains("dark-mode"));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const response = await fetch(`https://jobsbase-backend.onrender.com/jobs_business/${id}`);
        if (!response.ok) throw new Error("Applicant data not found");
        const data = await response.json();
        if (data.job && data.applicants) {
          setApplicantData(data.job);
        } else {
          setApplicantData(data);
        }
      } catch (error) {
        setError(error.message);
        console.error("Failed to fetch applicant data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);
async function handleChat(applicant) {
    setChatError(null);
    const userId = JSON.parse(localStorage.getItem("id") || "null");
    if (!userId || !applicant?.userId) { setChatError("This applicant does not have a linked account yet."); return; }
    const payload = {
      u1: userId,
      u2: applicant.userId || undefined,
      u2Email: applicant.email,
      user1_type: "business",
      user2_type: "individual",
      message: "Hello! I would like to connect with you regarding your application.",
      sender: userId,
      receiver: applicant.userId || undefined
    };
    const response = await apiFetch("/find-create-contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok || data.error) { setChatError(data.error || "Failed to start chat."); return; }
    navigate(`/business/chat?u1=${encodeURIComponent(userId)}&u2=${encodeURIComponent(applicant.userId)}`);
}
  // Open edit modal and prefill form
  const handleEditJob = () => {
    if (applicantData) {
      setEditForm({
        title: applicantData.title || '',
        location: applicantData.location || '',
        description: applicantData.description || '',
        skills: applicantData.skills || '',
        salary: applicantData.salary || ''
      });
      setEditError(null);
      setEditSuccess(null);
      setShowEditModal(true);
    }
  };

  // Handle form input change
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submit
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditLoading(true);
    setEditError(null);
    setEditSuccess(null);
    try {
      const response = await fetch(`https://jobsbase-backend.onrender.com/jobregi/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm)
      });
      if (!response.ok) throw new Error('Failed to update job');
      setEditSuccess('Job updated successfully!');
      setApplicantData((prev) => ({ ...prev, ...editForm }));
      setTimeout(() => setShowEditModal(false), 1200);
    } catch (err) {
      setEditError(err.message);
    } finally {
      setEditLoading(false);
    }
  };

  // Fetch applicants when modal is opened
  const handleViewApplications = async () => {
    setShowModal(true);
    setApplicantsLoading(true);
    setApplicantsError(null);
    try {
      const response = await fetch(`https://jobsbase-backend.onrender.com/jobs_business/${id}`);
      if (!response.ok) throw new Error("Failed to fetch applicants");
      const data = await response.json();
      if (data.applicants) {
        setApplicants(data.applicants);
      } else {
        setApplicants([]);
      }
    } catch (err) {
      setApplicantsError(err.message);
      setApplicants([]);
    } finally {
      setApplicantsLoading(false);
    }
  };

  // Handle delete job
  const handleDeleteJob = async () => {
    if (!deleteConfirm) { setDeleteConfirm(true); return; }
    setDeleteLoading(true);
    setDeleteError(null);
    setDeleteSuccess(null);

    try {
      const response = await fetch(`https://jobsbase-backend.onrender.com/jobregi/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete job");

      setDeleteSuccess("Job deleted successfully!");
      setDeleteConfirm(false);
      setTimeout(() => {
        window.location.href = "/business/manage-jobs"; // Adjust redirect path if needed
      }, 1500);
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <>
      <BusinessNavbar />
      <main className={`container py-5 ${isDarkMode ? "dark-mode" : ""}`}>
        <div className="text-center mb-4">
          <h1 className="display-5 fw-bold text-primary">Manage Applicants</h1>
        </div>

        {loading && (
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '40vh' }}>
            <div className="spinner-border text-primary me-3" role="status"></div>
            <span className="fs-4">Loading applicant data...</span>
          </div>
        )}

        {error && (
          <div className="alert alert-danger text-center">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            {error}
          </div>
        )}

        {!loading && !error && applicantData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="card shadow-lg mx-auto p-4 mb-5 bg-body rounded"
            style={{ maxWidth: 800 }}
          >
            <header className="mb-4 border-bottom pb-3">
              <h2 className="h3 fw-bold mb-1 text-primary">{applicantData.title}</h2>
              <p className="mb-1">
                <i className="bi bi-geo-alt-fill me-2 text-primary"></i>
                {applicantData.location}
              </p>
              {applicantData.salary && (
                <p className="fw-semibold text-success mb-0">
                  <i className="bi bi-currency-dollar me-2"></i>
                  ${applicantData.salary} USD
                </p>
              )}
            </header>

            <section className="mb-4">
              <h4 className="h6 text-uppercase text-muted mb-2">Description</h4>
              <p className="mb-0">{applicantData.description}</p>
            </section>

            <section className="mb-4">
              <h4 className="h6 text-uppercase text-muted mb-2">Required Skills</h4>
              {applicantData.skills ? (
                <div className="d-flex flex-wrap gap-2">
                  {applicantData.skills.split(",").map((skill, idx) => (
                    <span key={idx} className="badge bg-info text-dark px-3 py-2 fs-6">
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-muted">No skills listed</p>
              )}
            </section>

            <div className="d-flex flex-wrap gap-3 justify-content-center mt-4">
              <button className="btn btn-success px-4 fw-bold shadow-sm" onClick={handleViewApplications}>
                <i className="bi bi-check-circle-fill me-2"></i>View Applications
              </button>
              <button className="btn btn-outline-primary px-4 fw-bold shadow-sm" onClick={handleEditJob}>
                <i className="bi bi-pencil-fill me-2"></i>Edit Job
              </button>
              <button
                className="btn btn-outline-danger px-4 fw-bold shadow-sm"
                onClick={handleDeleteJob}
                disabled={deleteLoading}
              >
                <i className="bi bi-trash-fill me-2"></i>
                {deleteLoading ? "Deleting..." : "Delete Job"}
              </button>
            </div>

            {deleteError && (
              <div className="alert alert-danger text-center mt-3">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {deleteError}
              </div>
            )}
            {deleteSuccess && (
              <div className="alert alert-success text-center mt-3">
                <i className="bi bi-check-circle-fill me-2"></i>
                {deleteSuccess}
              </div>
            )}
            {deleteConfirm && !deleteLoading && (
              <div className="alert alert-warning d-flex align-items-center justify-content-between mt-3">
                <span>This will permanently delete the job and its applicant view.</span>
                <div className="d-flex gap-2"><button className="btn btn-sm btn-danger" onClick={handleDeleteJob}>Delete</button><button className="btn btn-sm btn-outline-secondary" onClick={() => setDeleteConfirm(false)}>Cancel</button></div>
              </div>
            )}
          </motion.div>
        )}
      </main>

      {/* Edit Job Modal */}
      {showEditModal && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.5)' }} tabIndex="-1" role="dialog">
          <div className="modal-dialog modal-lg modal-dialog-centered" role="document">
            <div className={`modal-content ${isDarkMode ? 'bg-dark text-light' : ''}`}>
              <div className="modal-header">
                <h5 className="modal-title">Edit Job</h5>
                <button type="button" className="btn-close" aria-label="Close" onClick={() => setShowEditModal(false)}></button>
              </div>
              <form onSubmit={handleEditSubmit}>
                <div className="modal-body">
                  {editError && (
                    <div className="alert alert-danger text-center mb-2">
                      <i className="bi bi-exclamation-triangle-fill me-2"></i>{editError}
                    </div>
                  )}
                  {editSuccess && (
                    <div className="alert alert-success text-center mb-2">
                      <i className="bi bi-check-circle-fill me-2"></i>{editSuccess}
                    </div>
                  )}
                  <div className="mb-3">
                    <label className="form-label">Title</label>
                    <input type="text" className="form-control" name="title" value={editForm.title} onChange={handleEditChange} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Location</label>
                    <input type="text" className="form-control" name="location" value={editForm.location} onChange={handleEditChange} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea className="form-control" name="description" value={editForm.description} onChange={handleEditChange} rows={3} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Skills (comma separated)</label>
                    <input type="text" className="form-control" name="skills" value={editForm.skills} onChange={handleEditChange} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Salary (USD)</label>
                    <input type="number" className="form-control" name="salary" value={editForm.salary} onChange={handleEditChange} required />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowEditModal(false)} disabled={editLoading}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary fw-bold" disabled={editLoading}>
                    {editLoading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Applicants Modal */}
      {showModal && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.5)' }} tabIndex="-1" role="dialog">
          <div className="modal-dialog modal-lg modal-dialog-centered" role="document">
            <div className={`modal-content ${isDarkMode ? 'bg-dark text-light' : ''}`}>
              <div className="modal-header">
                <h5 className="modal-title">Applicants</h5>
                <button type="button" className="btn-close" aria-label="Close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                {applicantsLoading && (
                  <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '20vh' }}>
                    <div className="spinner-border text-primary me-3" role="status"></div>
                    <span className="fs-5">Loading applicants...</span>
                  </div>
                )}
                {applicantsError && (
                  <div className="alert alert-danger text-center">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {applicantsError}
                  </div>
                )}
                {!applicantsLoading && !applicantsError && applicants.length === 0 && (
                  <div className="text-center text-muted">No applicants found for this job.</div>
                )}
                {!applicantsLoading && !applicantsError && applicants.length > 0 && (
                  <div className="table-responsive">
                    <table className="table table-bordered table-hover align-middle">
                      <thead className="table-light">
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Degree</th>
                          <th>School</th>
                          <th>Skills</th>
                          <th>Description</th>
                          <th>Chat</th>
                        </tr>
                      </thead>
                      <tbody>
                        {applicants.map((app, idx) => (
                          <tr key={app._id || idx}>
                            <td>{app.name}</td>
                            <td>{app.email}</td>
                            <td>{app.degree}</td>
                            <td>{app.school}</td>
                            <td>{app.skills}</td>
                            <td>{app.description}</td>
                            <td><button className="btn btn-sm btn-primary" onClick={() => handleChat(app)}>Chat</button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Close
                </button>
                {chatError && <div className="alert alert-danger mb-0 me-auto">{chatError}</div>}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ManageApplicants;
