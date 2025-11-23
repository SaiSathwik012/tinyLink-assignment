import { useState } from "react";
import api from "../api";

function AddLinkForm() {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    let req = {
      name: name,
      url: url,
      code: code || "",
    };

    try {
      await api.post("/api/links", req);

      setName("");
      setUrl("");
      setCode("");

      setIsLoading(false);
      window.location.href = "/";
    } catch (err) {
      setIsLoading(false);
      if (err.response && err.response.status === 409) {
        alert("Code already exists. Please use another code.");
        setCode("");
      } else {
        alert("Something went wrong.");
      }
    }
  };

  const generateRandomCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCode(result);
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-lg border-0 rounded-3">
            {/* Header */}
            <div className="card-header bg-primary text-white py-4 rounded-top-3">
              <div className="d-flex align-items-center">
                <div className="bg-white bg-opacity-20 rounded-circle p-2 me-3">
                  <i className="fa-solid fa-link fa-lg"></i>
                </div>
                <div>
                  <h4 className="mb-0 fw-bold">Create Short Link</h4>
                  <small className="opacity-75">Transform long URLs into short, shareable links</small>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                {/* Link Name */}
                <div className="mb-4">
                  <label htmlFor="name" className="form-label fw-semibold text-dark mb-2">
                    <i className="fa-solid fa-tag me-2 text-primary"></i>
                    Link Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="form-control form-control-lg border-1 shadow-sm"
                    placeholder="e.g., My Portfolio Website"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    style={{
                      borderColor: '#e0e0e0',
                      padding: '12px 16px',
                      fontSize: '1rem'
                    }}
                  />
                  <small className="text-muted">Give your link a recognizable name</small>
                </div>

                {/* URL */}
                <div className="mb-4">
                  <label htmlFor="url" className="form-label fw-semibold text-dark mb-2">
                    <i className="fa-solid fa-globe me-2 text-primary"></i>
                    Destination URL
                  </label>
                  <input
                    type="url"
                    id="url"
                    className="form-control form-control-lg border-1 shadow-sm"
                    placeholder="https://example.com/very-long-url-path"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    required
                    style={{
                      borderColor: '#e0e0e0',
                      padding: '12px 16px',
                      fontSize: '1rem'
                    }}
                  />
                  <small className="text-muted">Enter the full URL you want to shorten</small>
                </div>

                {/* Custom Code */}
                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <label htmlFor="code" className="form-label fw-semibold text-dark mb-0">
                      <i className="fa-solid fa-hashtag me-2 text-primary"></i>
                      Custom Code (Optional)
                    </label>
                    <button
                      type="button"
                      className="btn btn-outline-primary btn-sm"
                      onClick={generateRandomCode}
                    >
                      <i className="fa-solid fa-shuffle me-1"></i>
                      Generate
                    </button>
                  </div>
                  <div className="input-group">
                    <span
                      className="input-group-text bg-light border-end-0"
                      style={{
                        borderColor: '#e0e0e0',
                        padding: '12px 16px',
                        fontSize: '1rem'
                      }}
                    >
                      {process.env.REACT_APP_API_URL}/
                    </span>
                    <input
                      type="text"
                      id="code"
                      className="form-control form-control-lg border-1 border-start-0 shadow-sm"
                      placeholder="my-custom-code"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      style={{
                        borderColor: '#e0e0e0',
                        padding: '12px 16px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <small className="text-muted">
                    Leave blank for auto-generated code, or create a custom one
                  </small>
                </div>

                {/* Submit Button */}
                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg fw-semibold py-3"
                    disabled={isLoading}
                    style={{
                      fontSize: '1.1rem',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {isLoading ? (
                      <>
                        <i className="fa-solid fa-spinner fa-spin me-2"></i>
                        Creating Link...
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-plus me-2"></i>
                        Create Short Link
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Footer */}
            <div className="card-footer bg-light border-0 py-3 rounded-bottom-3">
              <div className="text-center">
                <small className="text-muted">
                  <i className="fa-solid fa-circle-info me-1"></i>
                  Your link will be available at: {process.env.REACT_APP_API_URL}/{code || 'your-code'}
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddLinkForm;