import React, { useState, useEffect } from "react";
import BusinessNavbar from "../BusinessHome/BusinessNavbar.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/businessupload.css";

function BusinessUpload() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [category, setCategory] = useState("course");
  const [tags, setTags] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(
    typeof window !== "undefined" && document.body.classList.contains("dark-mode")
  );

  // Dark mode detection
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.body.classList.contains("dark-mode"));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Title: ${title}\nCategory: ${category}\nDescription: ${description}\nTags: ${tags}\nFile: ${file ? file.name : "No file selected"}`);
    
    // Reset form
    setTitle("");
    setDescription("");
    setFile(null);
    setCategory("course");
    setTags("");
    // Reset file input
    document.getElementById('file').value = '';
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
  };

  const categories = [
    { value: "course", label: "Online Course", icon: "bi-book" },
    { value: "tutorial", label: "Tutorial Video", icon: "bi-play-circle" },
    { value: "webinar", label: "Webinar", icon: "bi-camera-video" },
    { value: "document", label: "Training Document", icon: "bi-file-text" },
    { value: "presentation", label: "Presentation", icon: "bi-easel" }
  ];

  return (
    <>
      <BusinessNavbar />
      <main className={`py-5 ${isDarkMode ? "dark-mode" : ""}`} style={{ 
        backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
        minHeight: '100vh'
      }}>
        <div className="container">
          {/* Header */}
          <div className="text-center mb-4">
            <div className="card shadow-lg mx-auto p-4 bg-body rounded" style={{ maxWidth: 600 }}>
              <h1 className="h3 fw-bold mb-3 text-primary">
                <i className="bi bi-cloud-upload-fill me-2"></i>Upload Content
              </h1>
              <p className="text-secondary mb-0">
                Share courses, videos, and training materials with job seekers
              </p>
            </div>
          </div>

          {/* Upload Form */}
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <div className="card shadow-lg border-0 bg-body rounded">
                <div className="card-body p-4">
                  <form onSubmit={handleSubmit}>
                    <div className="row g-4">
                      {/* Title */}
                      <div className="col-12">
                        <label htmlFor="title" className="form-label fw-semibold text-secondary">
                          <i className="bi bi-type me-2"></i>Title *
                        </label>
                        <input
                          type="text"
                          id="title"
                          className="form-control form-control-lg"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          required
                          placeholder="Enter a descriptive title for your content"
                        />
                      </div>

                      {/* Category Selection */}
                      <div className="col-12">
                        <label className="form-label fw-semibold text-secondary mb-3">
                          <i className="bi bi-tag me-2"></i>Content Category *
                        </label>
                        <div className="row g-3">
                          {categories.map((cat) => (
                            <div key={cat.value} className="col-12 col-md-4">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  name="category"
                                  id={cat.value}
                                  value={cat.value}
                                  checked={category === cat.value}
                                  onChange={(e) => setCategory(e.target.value)}
                                  required
                                />
                                <label className="form-check-label w-100" htmlFor={cat.value}>
                                  <div className="card border-2 h-100" style={{
                                    borderColor: category === cat.value ? '#0d6efd' : '#dee2e6',
                                    backgroundColor: category === cat.value ? '#e7f3ff' : 'transparent'
                                  }}>
                                    <div className="card-body p-3 text-center">
                                      <i className={`${cat.icon} fs-3 text-primary mb-2 d-block`}></i>
                                      <div className="fw-semibold">{cat.label}</div>
                                    </div>
                                  </div>
                                </label>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Description */}
                      <div className="col-12">
                        <label htmlFor="description" className="form-label fw-semibold text-secondary">
                          <i className="bi bi-chat-square-text me-2"></i>Description *
                        </label>
                        <textarea
                          id="description"
                          className="form-control"
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          required
                          placeholder="Provide a detailed description of your content:
• What will learners gain from this?
• What topics are covered?
• What skill level is required?
• How long is the content?"
                          rows={5}
                          style={{ resize: 'vertical' }}
                        />
                      </div>

                      {/* Tags */}
                      <div className="col-12">
                        <label htmlFor="tags" className="form-label fw-semibold text-secondary">
                          <i className="bi bi-tags me-2"></i>Tags
                        </label>
                        <input
                          type="text"
                          id="tags"
                          className="form-control"
                          value={tags}
                          onChange={(e) => setTags(e.target.value)}
                          placeholder="e.g., JavaScript, React, Web Development, Beginner (separate with commas)"
                        />
                        <div className="form-text">
                          Add relevant keywords to help users find your content
                        </div>
                      </div>

                      {/* File Upload */}
                      <div className="col-12">
                        <label htmlFor="file" className="form-label fw-semibold text-secondary">
                          <i className="bi bi-file-earmark-arrow-up me-2"></i>Select File *
                        </label>
                        <input
                          type="file"
                          id="file"
                          className="form-control form-control-lg"
                          accept="video/*,application/pdf,.doc,.docx,.ppt,.pptx"
                          onChange={handleFileChange}
                          required
                        />
                        <div className="form-text">
                          Supported formats: Video files (MP4, AVI, MOV), PDF, Word documents, PowerPoint presentations
                        </div>
                        
                        {/* File Preview */}
                        {file && (
                          <div className="mt-3 p-3 bg-light rounded">
                            <div className="d-flex align-items-center">
                              <i className="bi bi-file-earmark-check text-success fs-4 me-3"></i>
                              <div>
                                <div className="fw-semibold">{file.name}</div>
                                <small className="text-muted">
                                  Size: {(file.size / 1024 / 1024).toFixed(2)} MB
                                </small>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="col-12">
                        <div className="border-top pt-4">
                          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                            <button 
                              type="submit" 
                              className="btn btn-warning px-4 py-2 fw-bold shadow-sm"
                              disabled={!title || !description || !file}
                            >
                              <i className="bi bi-cloud-upload-fill me-2"></i>Upload Content
                            </button>
                            <button 
                              type="button" 
                              className="btn btn-outline-primary px-4 py-2 fw-bold shadow-sm"
                              onClick={() => {
                                setTitle("");
                                setDescription("");
                                setFile(null);
                                setCategory("course");
                                setTags("");
                                document.getElementById('file').value = '';
                              }}
                            >
                              <i className="bi bi-arrow-clockwise me-2"></i>Clear Form
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>

              {/* Upload Guidelines */}
              <div className="card shadow-lg border-0 bg-body rounded mt-4">
                <div className="card-header border-bottom">
                  <h5 className="fw-bold mb-0 text-primary">
                    <i className="bi bi-lightbulb-fill me-2"></i>Upload Guidelines
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    <div className="col-12 col-md-4">
                      <div className="text-center p-3">
                        <i className="bi bi-check-circle-fill text-success fs-3 mb-2 d-block"></i>
                        <h6 className="fw-bold">Quality Content</h6>
                        <p className="small text-muted mb-0">Ensure your content is educational and professional</p>
                      </div>
                    </div>
                    <div className="col-12 col-md-4">
                      <div className="text-center p-3">
                        <i className="bi bi-file-earmark-check text-success fs-3 mb-2 d-block"></i>
                        <h6 className="fw-bold">File Formats</h6>
                        <p className="small text-muted mb-0">MP4, PDF, DOC, DOCX, PPT, PPTX are supported</p>
                      </div>
                    </div>
                    <div className="col-12 col-md-4">
                      <div className="text-center p-3">
                        <i className="bi bi-shield-check text-success fs-3 mb-2 d-block"></i>
                        <h6 className="fw-bold">Content Review</h6>
                        <p className="small text-muted mb-0">All uploads are reviewed before going live</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default BusinessUpload;
