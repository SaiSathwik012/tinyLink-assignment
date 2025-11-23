import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";

function Stats() {
  const { code } = useParams();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api.get(`/api/links/${code}`)
      .then((res) => setData(res.data))
      .finally(() => setIsLoading(false));
  }, [code]);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  const getShortUrl = () => {
    return `${process.env.REACT_APP_API_URL}/${code}`;
  };

  if (isLoading) {
    return (
      <div className="container py-5">
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
          <div className="text-center">
            <div className="spinner-border text-primary mb-3" style={{ width: '3rem', height: '3rem' }}></div>
            <h5 className="text-muted">Loading stats...</h5>
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container py-5">
        <div className="text-center py-5">
          <i className="fa-solid fa-triangle-exclamation text-warning mb-3" style={{ fontSize: '4rem' }}></i>
          <h3 className="text-dark">Link Not Found</h3>
          <p className="text-muted mb-4">The requested link could not be found.</p>
          <Link to="/" className="btn btn-primary">
            <i className="fa-solid fa-arrow-left me-2"></i>
            Back to Links
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          {/* Header */}
          <div className="d-flex align-items-center mb-4">
            <Link to="/" className="btn btn-outline-secondary me-3">
              <i className="fa-solid fa-arrow-left"></i>
            </Link>
            <div>
              <h2 className="fw-bold text-dark mb-1">Link Analytics</h2>
              <p className="text-muted mb-0">Track performance and statistics for your shortened URL</p>
            </div>
          </div>

          {/* Quick Stats Cards */}
          <div className="row mb-4">
            <div className="col-md-4 mb-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: '60px', height: '60px' }}>
                    <i className="fa-solid fa-mouse text-primary fa-xl"></i>
                  </div>
                  <h3 className="fw-bold text-dark">{data.clicks}</h3>
                  <p className="text-muted mb-0">Total Clicks</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: '60px', height: '60px' }}>
                    <i className="fa-solid fa-calendar-check text-success fa-xl"></i>
                  </div>
                  <h5 className="fw-bold text-dark">
                    {data.last_clicked
                      ? new Date(data.last_clicked).toLocaleDateString()
                      : "Never"
                    }
                  </h5>
                  <p className="text-muted mb-0">Last Clicked</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="bg-info bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: '60px', height: '60px' }}>
                    <i className="fa-solid fa-link text-info fa-xl"></i>
                  </div>
                  <h6 className="fw-bold text-dark text-truncate">{code}</h6>
                  <p className="text-muted mb-0">Short Code</p>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Information */}
          <div className="row">
            <div className="col-lg-8">
              <div className="card border-0 shadow-sm mb-4">
                <div className="card-header bg-white py-3 border-0">
                  <h5 className="fw-bold mb-0 text-dark">
                    <i className="fa-solid fa-circle-info text-primary me-2"></i>
                    Link Details
                  </h5>
                </div>
                <div className="card-body p-4">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold text-muted small mb-1">Link Name</label>
                      <p className="fw-semibold text-dark fs-6">
                        {data.name || <span className="text-muted fst-italic">Untitled</span>}
                      </p>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold text-muted small mb-1">Short Code</label>
                      <div className="d-flex align-items-center">
                        <code className="bg-light border rounded px-3 py-2 text-dark fw-bold me-2">
                          {code}
                        </code>
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => copyToClipboard(getShortUrl())}
                          title="Copy short URL"
                        >
                          <i className="fa-regular fa-copy"></i>
                        </button>
                      </div>
                    </div>

                    <div className="col-12 mb-3">
                      <label className="form-label fw-semibold text-muted small mb-1">Short URL</label>
                      <div className="d-flex align-items-center">
                        <input
                          type="text"
                          className="form-control me-2"
                          value={getShortUrl()}
                          readOnly
                        />
                        <a
                          href={getShortUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-success"
                        >
                          <i className="fa-solid fa-arrow-up-right-from-square"></i>
                        </a>
                      </div>
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold text-muted small mb-1">Original URL</label>
                      <div className="bg-light border rounded p-3">
                        <p className="text-break mb-0 text-dark">{data.url}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card border-0 shadow-sm">
                <div className="card-header bg-white py-3 border-0">
                  <h5 className="fw-bold mb-0 text-dark">
                    <i className="fa-solid fa-chart-bar text-primary me-2"></i>
                    Activity
                  </h5>
                </div>
                <div className="card-body p-4">
                  <div className="mb-4">
                    <label className="form-label fw-semibold text-muted small mb-1">Last Clicked</label>
                    <p className="fw-semibold text-dark">
                      {data.last_clicked ? (
                        <>
                          {new Date(data.last_clicked).toLocaleDateString()}
                          <br />
                          <small className="text-muted">
                            {new Date(data.last_clicked).toLocaleTimeString()}
                          </small>
                        </>
                      ) : (
                        <span className="text-muted fst-italic">No clicks yet</span>
                      )}
                    </p>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold text-muted small mb-1">Status</label>
                    <div>
                      <span className="badge bg-success rounded-pill px-3 py-2">
                        <i className="fa-solid fa-circle-check me-1"></i>
                        Active
                      </span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <Link to="/" className="btn btn-outline-primary w-100 mb-2">
                      <i className="fa-solid fa-list me-2"></i>
                      View All Links
                    </Link>
                    <Link to="/add-link" className="btn btn-primary w-100">
                      <i className="fa-solid fa-plus me-2"></i>
                      Create New Link
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;