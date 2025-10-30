// pages/index.tsx
import { useContext, useEffect, useState } from "react";
import AuthContext from "../src/context/AuthContext";
import Link from "next/link";
import API from "../src/services/api";
import { FaRocket, FaClipboardList, FaChartLine } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import Particles from "../src/components/Particles";
export default function Home() {
  const { user } = useContext(AuthContext);
  const [summary, setSummary] = useState({ totalNotes: 0, recent: [] as any[] });
  const [loadingSummary, setLoadingSummary] = useState(false);

  useEffect(() => {
    // init AOS only on client
    try {
      AOS.init({ duration: 900, once: false, mirror: true, });
    } catch (e) {
      console.warn("AOS init failed", e);
    }
  }, []);

  useEffect(() => {
    if (!user) return;
    setLoadingSummary(true);
    (async () => {
      try {
        const res = await API.get("/notes");
        const notes = res.data || [];
        setSummary({ totalNotes: notes.length, recent: notes.slice(0, 5) });
      } catch (e) {
        console.warn("summary fetch failed", e);
        setSummary({ totalNotes: 0, recent: [] });
      } finally {
        setLoadingSummary(false);
      }
    })();
  }, [user]);

  return (
    <main style={{ position: "relative", minHeight: "100vh", paddingTop: 110 }}>
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Particles count={800} size={1.4} color={"#0b5ed7"} />
      </div>
      <div style={{ position: "relative", zIndex: 2 }} className="container py-5">
        <div className="row align-items-center">
          <div id="home" className="col-md-7" data-aos="fade-right">
            <div className="glass-card p-4 p-md-5">
              <h1 style={{ textShadow: "2px 1px black" }} className="display-4">Build, track and analyze — your crypto companion</h1>
              <p style={{ textShadow: "1px 1px black" }} className="lead">
                A secure starter with authentication, CRUD and analytics. Start small, grow fast.
              </p>

              <div className="mt-4 d-flex gap-3">
                {!user && (
                  <Link href="/register" legacyBehavior>
                    <a className="btn btn-danger btn-lg">Get Started</a>
                  </Link>
                )}
                <Link href={user ? "/dashboard" : "/login"} legacyBehavior>
                  <a className="btn btn-outline-primary btn-lg">
                    {user ? "Go to Dashboard" : "Login"}
                  </a>
                </Link>
              </div>
            </div>

              <style jsx>{`
                /* Glass card container */
                .glass-card {
                  position: relative;
                  border-radius: 18px;
                  overflow: hidden;
                  /* left: less opaque (more transparent), right: more opaque */
                  background: linear-gradient(
                    90deg,
                    rgba(255,255,255,0.16) 0%,
                    rgba(255,255,255,0.26) 40%,
                    rgba(255,255,255,0.36) 100%
                  );
                  border: 1px solid rgba(255,255,255,0.09);
                  box-shadow: 0 10px 30px rgba(6,8,20,0.45);
                  backdrop-filter: blur(10px) saturate(120%);
                  -webkit-backdrop-filter: blur(10px) saturate(120%);
                  transition: transform .25s ease, box-shadow .25s ease;
                }

                /* Slight lift on hover to feel interactive */
                .glass-card:hover {
                  transform: translateY(-6px);
                  box-shadow: 0 18px 40px rgba(6,8,20,0.52);
                }

                /* Responsive: smaller radius/padding on mobile */
                @media (max-width: 767px) {
                  .glass-card {
                    border-radius: 12px;
                    padding: 1.25rem;
                  }
                  .glass-title { font-size: 1.6rem; }
                }
              `}</style>
          </div>

          <div className="col-md-5" data-aos="fade-left">
            <div className="card shadow-sm p-4">
              <h5 className="mb-3">What you get</h5>
              <ul className="list-unstyled mb-3">
                <li className="mb-2"><FaRocket className="me-2 text-danger" /> Fast auth flow (JWT)</li>
                <li className="mb-2"><FaClipboardList className="me-2 text-success" /> CRUD notes / trades</li>
                <li className="mb-2"><FaChartLine className="me-2 text-primary" /> Lightweight analytics</li>
              </ul>

              {user ? (
                <div className="mt-3 border-top pt-3">
                  <small className="text-muted">Signed in as</small>
                  <div className="d-flex justify-content-between align-items-center">
                    <strong>{user?.name || user?.email}</strong>
                    <div>
                      <Link href="/dashboard" legacyBehavior>
                        <a className="btn btn-sm btn-primary me-2">Open Dashboard</a>
                      </Link>
                    </div>
                  </div>

                  <div className="mt-3">
                    <small className="text-muted">Your summary</small>
                    <h4 className="mb-0">{loadingSummary ? "…" : summary.totalNotes} item{summary.totalNotes !== 1 ? "s" : ""}</h4>
                    <small className="text-muted">Recent</small>
                    <ul className="list-unstyled mt-2">
                      {summary.recent.length === 0 ? <li className="text-muted">No recent items</li> :
                        summary.recent.map((n:any) => <li key={n._id} className="small">{n.title || "(untitled)"}</li>)
                      }
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="mt-3 text-muted">Create an account to see a personalized summary here.</div>
              )}
            </div>
          </div>
        </div>

        {/* features row */}
        <div className="row mt-5">
          <div className="col-md-4" data-aos="fade-up"><div className="card p-4 text-center"><h5>Secure</h5><p className="small text-muted">bcrypt + JWT</p></div></div>
          <div className="col-md-4" data-aos="fade-up" data-aos-delay="100"><div className="card p-4 text-center"><h5>Responsive</h5><p className="small text-muted">Bootstrap + Next.js</p></div></div>
          <div className="col-md-4" data-aos="fade-up" data-aos-delay="200"><div className="card p-4 text-center"><h5>Extendable</h5><p className="small text-muted">Add more entities or analytics</p></div></div>
        </div>
      </div>
      <section id="programs" className="py-5 bg-light" data-aos="fade-up">
        <div className="container text-center">
          <br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br>
          <h2 className="fw-bold mb-4">Our Programs</h2>
          <p className="text-muted mb-5">
            Explore a range of tools and learning paths designed to help you grow
            in crypto, finance, and automation.
          </p>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm p-4 border-0">
                <FaRocket className="text-primary fs-1 mb-3" />
                <h5>Automation Hub</h5>
                <p className="text-muted small">
                  Automate your workflows with AI-driven tools and reduce manual
                  effort.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm p-4 border-0">
                <FaClipboardList className="text-success fs-1 mb-3" />
                <h5>Crypto Insights</h5>
                <p className="text-muted small">
                  Get curated market data, trends, and analytics for smarter
                  trading.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm p-4 border-0">
                <FaChartLine className="text-danger fs-1 mb-3" />
                <h5>Portfolio Tracker</h5>
                <p className="text-muted small">
                  Manage and analyze your investments with real-time tracking.
                </p>
              </div>
            </div>
          </div><br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br>
        </div>
      </section>
      <section id="about" className="py-5" data-aos="fade-up">
        <div className="container"><br></br><br></br><br></br><br></br><br></br>
        <div className="glass-card p-4 p-md-5">
            <div className="row align-items-center">
              <div className="col-md-6">
                <h2 className="fw-bold mb-3">About Us</h2>
                <p className="text-muted">
                  AutoMate is built to empower users with seamless automation,
                  trading tools, and personalized analytics — all within a secure,
                  user-friendly environment.
                </p>
                <p className="text-muted">
                  Our mission is to simplify complex systems through modern
                  interfaces and AI-backed decision support, enabling individuals to
                  make smarter, data-driven moves.
                </p>
              </div>
              <div className="col-md-6 text-center">
                <img
                  src="https://insights.fusemachines.com/wp-content/uploads/2022/04/pxfuel.com-6-scaled.jpg"
                  alt="About illustration"
                  className="img-fluid rounded-4 shadow-sm"
                  style={{ maxHeight: 280 }}
                />
              </div>
            </div>
          </div>
          <style jsx>{`
                /* Glass card container */
                .glass-card {
                  position: relative;
                  border-radius: 18px;
                  overflow: hidden;
                  /* left: less opaque (more transparent), right: more opaque */
                  background: linear-gradient(
                    90deg,
                    rgba(255,255,255,0.16) 0%,
                    rgba(255,255,255,0.26) 40%,
                    rgba(255,255,255,0.36) 100%
                  );
                  border: 1px solid rgba(255,255,255,0.09);
                  box-shadow: 0 10px 30px rgba(6,8,20,0.45);
                  backdrop-filter: blur(10px) saturate(120%);
                  -webkit-backdrop-filter: blur(10px) saturate(120%);
                  transition: transform .25s ease, box-shadow .25s ease;
                }

                /* Slight lift on hover to feel interactive */
                .glass-card:hover {
                  transform: translateY(-6px);
                  box-shadow: 0 18px 40px rgba(6,8,20,0.52);
                }

                /* Responsive: smaller radius/padding on mobile */
                @media (max-width: 767px) {
                  .glass-card {
                    border-radius: 12px;
                    padding: 1.25rem;
                  }
                  .glass-title { font-size: 1.6rem; }
                }
              `}</style>
        </div><br></br><br></br><br></br><br></br>
      </section>
      <section id="contact" className="py-5 bg-light" data-aos="fade-up">
        <div className="container text-center"><br></br><br></br><br></br><br></br><br></br><br></br>
          <h2 className="fw-bold mb-4">Contact Us</h2>
          <p className="text-muted mb-5">
            Have questions or suggestions? We’d love to hear from you.
          </p>
          <form className="mx-auto" style={{ maxWidth: 600 }}>
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div className="col-md-6">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email Address"
                  required
                />
              </div>
              <div className="col-12">
                <textarea
                  className="form-control"
                  rows={4}
                  placeholder="Your Message"
                  required
                ></textarea>
              </div>
              <div className="col-12">
                <button className="btn btn-primary btn-lg mt-2" type="submit">
                  Send Message
                </button>
              </div>
            </div>
          </form>
        </div><br></br><br></br><br></br><br></br><br></br><br></br><br></br>
      </section>
    </main>
  );
}
