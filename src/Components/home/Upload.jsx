import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "../../styles/Upload.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import Navb from "./HomeNav";

function Upload() {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:9000";
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [previewURL, setPreviewURL] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(
    typeof window !== "undefined" && document.body.classList.contains("dark-mode")
  );

  // Dark mode observer
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.body.classList.contains("dark-mode"));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setPreviewURL(URL.createObjectURL(selectedFile));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !file) {
      setError("Please fill out all fields and select a file.");
      return;
    }

    setUploading(true);
    
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const response = await fetch(`${API_URL}/content`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ownerId: JSON.parse(localStorage.getItem("id") || "null"), title, description, category: "course", fileName: file.name, mimeType: file.type, fileData: reader.result }) });
        if (!response.ok) throw new Error("Upload failed");
        setSubmitted(true); setError("");
      } catch (uploadError) { setError(uploadError.message); }
      finally { setUploading(false); }
    };
    reader.onerror = () => { setError("Could not read the selected file"); setUploading(false); };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setSubmitted(false);
    setTitle("");
    setDescription("");
    setFile(null);
    setPreviewURL(null);
    setError("");
  };

  return (
    <>
      <Navb />
      <main className={`container py-5 ${isDarkMode ? "dark-mode" : ""}`}>
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-5"
        >
          <h1 className="display-5 fw-bold text-primary mb-3">Upload Course or Video</h1>
          <p className="lead text-secondary">Share your knowledge with the community</p>
        </motion.header>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            {!submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="card shadow-lg bg-body rounded"
              >
                <div className="card-body p-5">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                      <label htmlFor="title" className="form-label fw-semibold">
                        <i className="bi bi-type me-2 text-primary"></i>
                        Title
                      </label>
                      <input
                        id="title"
                        type="text"
                        className="form-control form-control-lg"
                        placeholder="Enter a descriptive title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                      />
                    </div>

                    <div className="mb-4">
                      <label htmlFor="description" className="form-label fw-semibold">
                        <i className="bi bi-chat-text-fill me-2 text-info"></i>
                        Description
                      </label>
                      <textarea
                        id="description"
                        rows="4"
                        className="form-control form-control-lg"
                        placeholder="Describe your content and what viewers will learn"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                      />
                    </div>

                    <div className="mb-4">
                      <label htmlFor="fileUpload" className="form-label fw-semibold">
                        <i className="bi bi-cloud-upload-fill me-2 text-success"></i>
                        Select File
                      </label>
                      <input
                        id="fileUpload"
                        type="file"
                        className="form-control form-control-lg"
                        accept="video/*,.pdf,.doc,.docx"
                        onChange={handleFileChange}
                      />
                      <div className="form-text">
                        Supported formats: Video files (MP4, AVI, MOV), Documents (PDF, DOC, DOCX)
                      </div>
                    </div>

                    {previewURL && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="card bg-light border-0 mb-4"
                      >
                        <div className="card-body">
                          <h6 className="card-title fw-semibold mb-3">
                            <i className="bi bi-eye-fill me-2 text-primary"></i>
                            Preview
                          </h6>
                          {file.type.startsWith("video/") ? (
                            <video 
                              src={previewURL} 
                              controls 
                              className="w-100 rounded shadow-sm"
                              style={{ maxHeight: '300px' }}
                            />
                          ) : (
                            <div className="d-flex align-items-center p-3 bg-white rounded border">
                              <i className="bi bi-file-earmark-text-fill text-primary fs-3 me-3"></i>
                              <div>
                                <p className="fw-semibold mb-1">{file.name}</p>
                                <small className="text-muted">
                                  {(file.size / 1024 / 1024).toFixed(2)} MB
                                </small>
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}

                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="alert alert-danger"
                      >
                        <i className="bi bi-exclamation-triangle-fill me-2"></i>
                        {error}
                      </motion.div>
                    )}

                    <div className="d-grid gap-2">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="btn btn-success btn-lg fw-bold shadow-sm"
                        disabled={uploading}
                      >
                        {uploading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                            Uploading...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-cloud-upload-fill me-2"></i>
                            Upload Content
                          </>
                        )}
                      </motion.button>
                    </div>
                  </form>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="card shadow-lg bg-body rounded text-center"
              >
                <div className="card-body p-5">
                  <div className="text-success mb-4">
                    <i className="bi bi-check-circle-fill" style={{ fontSize: '4rem' }}></i>
                  </div>
                  <h3 className="h4 fw-bold text-success mb-3">Upload Successful!</h3>
                  <p className="text-secondary mb-4">
                    Your content has been uploaded successfully and is now available to the community. Thank you for sharing!
                  </p>
                  <div className="d-flex gap-3 justify-content-center">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={resetForm}
                      className="btn btn-primary fw-bold shadow-sm"
                    >
                      Upload Another
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => window.location.href = "/home"}
                      className="btn btn-outline-primary fw-bold shadow-sm"
                    >
                      Go to Home
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

export default Upload;
