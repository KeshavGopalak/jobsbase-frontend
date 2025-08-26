import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import BusinessNavbar from "../BusinessHome/BusinessNavbar.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';

function ManageApplicants() {
  const { id } = useParams();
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
        const response = await fetch(`https://7z5574jm-9000.use.devtunnels.ms/jobs_business/${id}`);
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
function handleChat() {
    if (applicants.length === 0) {
      alert("No applicants to chat with.");
      return;
    }
    const firstApplicant = applicants[0];
    const userId = localStorage.getItem("id");
    if (!userId) {
      alert("User ID not found. Please log in again.");
      return;
    }
    const payload = {
      u1: userId,
      u2: firstApplicant._id,
      user1_type: "business",
      user2_type: "individual",
      message: "Hello! I would like to connect with you regarding your application.",
      sender: userId,
      receiver: firstApplicant._id
    };
    fetch("https://7z5574jm-9000.use.devtunnels.ms/find-create-contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          alert(`Error: ${data.error}`);
        } else {
          alert("Chat initiated successfully!");
          window.location.href = `/business/chat/${data.chat._id}`;
        }
      })
      .catch(err => {
        console.error("Chat initiation failed:", err);
        alert("Failed to initiate chat. Please try again later.");
      });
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
      const response = await fetch(`https://7z5574jm-9000.use.devtunnels.ms/jobregi/${id}`, {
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
      const response = await fetch(`https://7z5574jm-9000.use.devtunnels.ms/jobs_business/${id}`);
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
    if (!window.confirm("Are you sure you want to delete this job? This action cannot be undone.")) {
      return;
    }
    setDeleteLoading(true);
    setDeleteError(null);
    setDeleteSuccess(null);

    try {
      const response = await fetch(`https://7z5574jm-9000.use.devtunnels.ms/jobregi/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete job");

      setDeleteSuccess("Job deleted successfully!");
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
                <button className="btn btn-primary" onClick={handleChat}>
                  Chat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ManageApplicants;
