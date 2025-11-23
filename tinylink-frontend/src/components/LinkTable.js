import { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";

function LinkTable() {
  const [links, setLinks] = useState([]);

  const fetchLinks = () => {
    api.get("/api/links").then((res) => setLinks(res.data));
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  const handleDelete = async (code) => {
    if (window.confirm("Are you sure you want to delete this link?")) {
      try {
        await api.delete(`/api/links/${code}`);
        fetchLinks();
      } catch (error) {
        alert("Failed to delete the link!");
      }
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // You can add a toast notification here instead of alert
    alert("Copied to clipboard!");
  };

  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-white border-0 py-3">
        <h5 className="mb-0 fw-semibold text-dark">Your Links</h5>
        <small className="text-muted">Manage all your shortened URLs</small>
      </div>

      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="bg-light">
              <tr>
                <th className="ps-4 fw-semibold text-muted small text-uppercase">Name</th>
                <th className="fw-semibold text-muted small text-uppercase">Short Code</th>
                <th className="fw-semibold text-muted small text-uppercase">Original URL</th>
                <th className="fw-semibold text-muted small text-uppercase text-center">Clicks</th>
                <th className="fw-semibold text-muted small text-uppercase">Last Clicked</th>
                <th className="fw-semibold text-muted small text-uppercase text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {links.map((link, index) => (
                <tr key={link.code} className={index % 2 === 0 ? 'bg-white' : 'bg-light'}>
                  {/* Name */}
                  <td className="ps-4">
                    <div className="d-flex align-items-center">
                      <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3"
                        style={{ width: '32px', height: '32px' }}>
                        <i className="fa-solid fa-link text-white" style={{ fontSize: '12px' }}></i>
                      </div>
                      <span className="fw-medium text-dark">
                        {link.name || <span className="text-muted fst-italic">Untitled</span>}
                      </span>
                    </div>
                  </td>

                  {/* Code */}
                  <td>
                    <div className="d-flex align-items-center">
                      <code className="bg-light border rounded px-2 py-1 me-2 text-primary">
                        {link.code}
                      </code>
                      <button
                        className="btn btn-sm btn-outline-secondary border-0"
                        onClick={() => copyToClipboard(`${process.env.REACT_APP_API_URL}/${link.code}`)}
                        title="Copy short URL"
                      >
                        <i className="fa-regular fa-copy fa-xs"></i>
                      </button>
                    </div>
                  </td>

                  {/* URL */}
                  <td>
                    <div className="text-truncate" style={{ maxWidth: '200px' }} title={link.url}>
                      {link.url}
                    </div>
                  </td>

                  {/* Clicks */}
                  <td className="text-center">
                    <span className={`badge ${link.clicks > 0 ? 'bg-success' : 'bg-secondary'} rounded-pill px-3 py-2`}>
                      {link.clicks}
                    </span>
                  </td>

                  {/* Last Clicked */}
                  <td>
                    <small className={link.last_clicked ? "text-dark" : "text-muted fst-italic"}>
                      {link.last_clicked
                        ? new Date(link.last_clicked).toLocaleDateString() + ' ' +
                        new Date(link.last_clicked).toLocaleTimeString()
                        : "Never"}
                    </small>
                  </td>

                  {/* Actions */}
                  <td className="text-center">
                    <div className="btn-group btn-group-sm" role="group">
                      {/* View Button */}
                      <Link
                        className="btn btn-outline-primary border-end-0 rounded-start"
                        to={`/code/${link.code}`}
                        title="View Details"
                      >
                        <i className="fa-solid fa-eye"></i>
                      </Link>

                      {/* Share Button */}
                      <a
                        className="btn btn-outline-success border-left-0 border-right-0 rounded-0"
                        href={`${process.env.REACT_APP_API_URL}/${link.code}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open Link"
                      >
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>

                      {/* Delete Button */}
                      <button
                        className="btn btn-outline-danger border-start-0 rounded-end"
                        onClick={() => handleDelete(link.code)}
                        title="Delete Link"
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {links.length === 0 && (
            <div className="text-center py-5">
              <div className="mb-3">
                <i className="fa-solid fa-link text-muted" style={{ fontSize: '3rem' }}></i>
              </div>
              <h5 className="text-muted">No links created yet</h5>
              <p className="text-muted mb-3">Get started by creating your first shortened URL</p>
              <Link to="/add-link" className="btn btn-primary">
                <i className="fa-solid fa-plus me-2"></i>
                Create First Link
              </Link>
            </div>
          )}
        </div>
      </div>

      {links.length > 0 && (
        <div className="card-footer bg-white border-0 py-3">
          <div className="row align-items-center">
            <div className="col-md-6">
              <small className="text-muted">
                Showing <strong>{links.length}</strong> link{links.length !== 1 ? 's' : ''}
              </small>
            </div>
            <div className="col-md-6 text-md-end">
              <small className="text-muted">
                Total clicks: <strong>{links.reduce((sum, link) => sum + link.clicks, 0)}</strong>
              </small>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LinkTable;