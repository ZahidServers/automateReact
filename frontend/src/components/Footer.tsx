// src/components/Footer.tsx
import React from "react";
import Link from "next/link";
import { FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer mt-6">
      <div className="container py-5">
        <div className="row gy-4">
          <div className="col-md-4">
            <Link href="/" legacyBehavior>
              <a className="d-flex align-items-center gap-2 footer-brand">
                {/* Replace src with your logo if present */}
                <span className="fw-bold">AutoMate</span>
              </a>
            </Link>
            <p className="mt-3 small text-info">
              A lightweight starter for JWT auth, CRUD and analytics — built with Next.js & Express.
            </p>
          </div>

          <div className="col-md-2">
            <h6 className="mb-3">Product</h6>
            <ul className="list-unstyled small">
              <li><Link href="/features" legacyBehavior><a>Features</a></Link></li>
              <li><Link href="/pricing" legacyBehavior><a>Pricing</a></Link></li>
              <li><Link href="/docs" legacyBehavior><a>Docs</a></Link></li>
            </ul>
          </div>

          <div className="col-md-2">
            <h6 className="mb-3">Resources</h6>
            <ul className="list-unstyled small">
              <li><Link href="/blog" legacyBehavior><a>Blog</a></Link></li>
              <li><Link href="/faq" legacyBehavior><a>FAQ</a></Link></li>
              <li><Link href="/contact" legacyBehavior><a>Contact</a></Link></li>
            </ul>
          </div>

          <div className="col-md-4">
            <h6 className="mb-3">Stay in touch</h6>
            <p className="small text-info">Follow us for updates and releases. Or drop a mail and we’ll reply.</p>

            <div className="d-flex align-items-center gap-3 mb-3">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="social-link">
                <FaTwitter />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="social-link">
                <FaGithub />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-link">
                <FaLinkedin />
              </a>
            </div>

            <form className="d-flex" onSubmit={(e) => { e.preventDefault(); alert('Thanks — newsletter signup placeholder'); }}>
              <input type="email" className="form-control me-2" placeholder="Your email" aria-label="Email"/>
              <button className="btn btn-primary" type="submit">Subscribe</button>
            </form>
          </div>
        </div>

        <hr className="my-4" />

        <div className="d-flex justify-content-between align-items-center small text-info">
          <div>© {year} AutoMate. All rights reserved.</div>
          <div>
            <Link href="/privacy" legacyBehavior><a className="me-3">Privacy</a></Link>
            <Link href="/terms" legacyBehavior><a>Terms</a></Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .site-footer { background: #0f1724; color: #d1d5db; }
        .site-footer a { color: #d1d5db; text-decoration: none; }
        .site-footer a:hover { color: #fff; text-decoration: underline; }
        .footer-brand img { filter: brightness(200%); }
        .social-link { display: inline-flex; align-items: center; justify-content: center; width:36px; height:36px; border-radius:6px; background: rgba(255,255,255,0.04); color: #d1d5db; transition: all .15s; }
        .social-link:hover { transform: translateY(-3px); background: rgba(255,255,255,0.08); color: #fff; }
        @media (max-width: 575px) {
          .site-footer .container { padding-left: 1rem; padding-right: 1rem; }
        }
      `}</style>
    </footer>
  );
}
