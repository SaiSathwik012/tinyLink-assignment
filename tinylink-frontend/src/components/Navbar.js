import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3">
      <div className="container">

        {/* LEFT — BRAND */}
        <Link className="navbar-brand fw-bold fs-4" to="/">
          Tiny<span style={{ color: "#0d6efd" }}>Link</span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          {/* CENTER — NAV LINKS */}
          <ul className="navbar-nav mx-auto gap-3">

            <li className="nav-item">
              <Link
                className={`nav-link nav-link-custom ${location.pathname === "/" ? "active-link" : ""
                  }`}
                to="/"
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <a
                className="nav-link nav-link-custom"
                href="https://tinylink-kis1.onrender.com/healthz"
                target="_blank"
              >
                Healthz
              </a>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link nav-link-custom ${location.pathname === "/add-link" ? "active-link" : ""
                  }`}
                to="/add-link"
              >
                Add Link
              </Link>
            </li>

          </ul>

          {/* RIGHT — CTA BUTTON */}
          <Link
            to="/add-link"
            className="btn btn-primary px-4 py-2 fw-semibold shadow-sm"
          >
            + Create Link
          </Link>

        </div>
      </div>

      <style>
        {`
        .nav-link-custom {
          font-weight: 500;
          padding: 8px 14px;
          border-radius: 6px;
          transition: all .25s ease;
        }
        .nav-link-custom:hover {
          background: rgba(13, 110, 253, 0.08);
          color: #0d6efd !important;
        }
        .active-link {
          color: #0d6efd !important;
          background: rgba(13, 110, 253, 0.15);
          border-radius: 6px;
          font-weight: 600;
        }
        `}
      </style>
    </nav>
  );
}
