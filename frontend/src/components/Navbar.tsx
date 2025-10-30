// src/components/Navbar.tsx
"use client";
import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import AuthContext from "../context/AuthContext";

export default function Navbar() {
  const { user, loading, logout } = useContext(AuthContext);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top py-3 ${scrolled ? "scrolled" : ""}`}
      style={{ transition: "background-color .25s", zIndex: 9999 }}
    >
      <div className="container">
        <Link href="/" legacyBehavior>
          <a className="navbar-brand d-flex align-items-center gap-2">
            {/* brand-text will be colored by CSS depending on .scrolled */}
            <span className="brand-text fw-bold ms-1">AutoMate</span>
          </a>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <Link href="/" legacyBehavior>
                <a className="nav-link nav-animate">Home</a>
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/#programs" legacyBehavior>
                <a className="nav-link">Programs</a>
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/#about" legacyBehavior>
                <a className="nav-link">About Us</a>
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/#contact" legacyBehavior>
                <a className="nav-link">Contact Us</a>
              </Link>
            </li>

            {!loading && !user && (
              <>
                <li className="nav-item">
                  <Link href="/login" legacyBehavior>
                    <a className="nav-link">Login</a>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link href="/register" legacyBehavior>
                    <a className="nav-link">Register</a>
                  </Link>
                </li>
              </>
            )}

            {!loading && user && (
              <>
                <li className="nav-item">
                  <Link href="/dashboard" legacyBehavior>
                    <a className="nav-link">Dashboard</a>
                  </Link>
                </li>

                <li className="nav-item d-flex align-items-center ms-3">
                  <div className="me-3 text-end">
                    <small className="d-block text-muted" style={{ fontSize: ".75rem" }}>
                      Signed in as
                    </small>
                    {/* user-name color toggles with scrolled too */}
                    <strong className="user-name">{user?.name || user?.email}</strong>
                  </div>
                  <button className={`btn ${scrolled ? "btn-outline-light" : "btn-outline-dark"} btn-sm`} onClick={() => logout()}>
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          background: transparent;
          backdrop-filter: blur(8px);
        }

        /* scrolled background */
        .navbar.scrolled {
          background: linear-gradient(90deg, rgba(29, 124, 240, 0.67), rgba(0, 87, 179, 0.75));
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
        }

        /* DEFAULT (not scrolled): brand and links are dark/black */
        .brand-text,
        .nav-link,
        .user-name {
          color: #111 !important; /* black when transparent */
        }

        /* If scrolled, invert to white */
        .navbar.scrolled .brand-text,
        .navbar.scrolled .nav-link,
        .navbar.scrolled .user-name {
          color: #fff !important;
        }

        /* nav link base */
        .nav-link {
          position: relative;
          overflow: hidden;
          padding-bottom: 8px;
          font-weight: 600;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        /* underline using ::after (CSS-only) */
        .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          height: 3px;
          width: 0%;
          border-radius: 999px;
          background: linear-gradient(90deg, #ff007a, #1d7cf0, #00fff0);
          background-size: 300% 100%;
          transition: width 380ms cubic-bezier(.2,.9,.2,1);
          will-change: width;
        }

        .nav-link:hover::after,
        .nav-link:focus::after {
          width: 100%;
        }

        /* animated gradient shimmer when class present */
        @keyframes gradientFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .nav-animate::after {
          animation: gradientFlow 3s linear infinite;
        }

        /* Toggler icon color tweak for transparent state:
           bootstrap's default toggler-icon is an SVG background. We invert color via filter. */
        .navbar .navbar-toggler-icon {
          filter: invert(0%); /* dark icon by default */
        }
        .navbar.scrolled .navbar-toggler-icon {
          filter: invert(100%); /* white icon when scrolled */
        }

        /* small responsive tweaks */
        @media (max-width: 575px) {
          .nav-link { padding-bottom: 6px; font-size: 14px; }
        }
      `}</style>
    </nav>
  );
}
