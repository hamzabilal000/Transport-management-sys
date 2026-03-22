import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  size: `${4 + Math.random() * 8}px`,
  delay: `${Math.random() * 8}s`,
  duration: `${6 + Math.random() * 8}s`,
}));

export default function Login() {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ email: "", password: "", name: "", company: "" });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/");
    }, 2000);
  };

  useEffect(() => {
    const timer = setInterval(() => setStep((p) => (p + 1) % 3), 3000);
    return () => clearInterval(timer);
  }, []);

  const panels = [
    { icon: "🗺️", title: "Real-Time Route Intelligence", desc: "AI optimizes every route, cutting fuel costs by up to 30%." },
    { icon: "📡", title: "Live Fleet Tracking", desc: "GPS pinpoints every vehicle on one unified map dashboard." },
    { icon: "📊", title: "Analytics That Drive Action", desc: "Driver scores, delivery KPIs, and cost breakdowns at a glance." },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:wght@300;400;500;600;700&family=Barlow+Condensed:wght@700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #0A0C0F;
          --surface: #111318;
          --surface2: #181C23;
          --border: rgba(255,255,255,0.07);
          --text: #F0F2F5;
          --text-muted: #7A8899;
          --orange: #FF6B2B;
          --orange-glow: rgba(255, 107, 43, 0.3);
          --cyan: #00D4AA;
          --font-display: 'Bebas Neue', sans-serif;
          --font-cond: 'Barlow Condensed', sans-serif;
          --font-body: 'Barlow', sans-serif;
        }

        body {
          background: var(--bg);
          color: var(--text);
          font-family: var(--font-body);
          min-height: 100vh;
          overflow-x: hidden;
        }

        .login-page {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 100vh;
        }

        /* ── LEFT PANEL ── */
        .left-panel {
          position: relative;
          background: var(--surface);
          display: flex;
          flex-direction: column;
          padding: 48px;
          overflow: hidden;
        }
        .left-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 60% 50% at 30% 20%, rgba(255,107,43,0.12) 0%, transparent 70%),
            radial-gradient(ellipse 40% 40% at 80% 80%, rgba(79,142,247,0.08) 0%, transparent 70%);
          z-index: 0;
        }
        .grid-overlay {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,107,43,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,107,43,0.04) 1px, transparent 1px);
          background-size: 48px 48px;
          z-index: 0;
        }
        .particle {
          position: absolute;
          border-radius: 50%;
          background: var(--orange);
          opacity: 0;
          animation: float-particle linear infinite;
          z-index: 0;
        }
        @keyframes float-particle {
          0% { opacity: 0; transform: translateY(0) scale(0); }
          10% { opacity: 0.4; transform: scale(1); }
          90% { opacity: 0.2; }
          100% { opacity: 0; transform: translateY(-120px) scale(0); }
        }
        .left-content {
          position: relative;
          z-index: 1;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .left-logo {
          font-family: var(--font-display);
          font-size: 2.2rem;
          letter-spacing: 2px;
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          color: var(--text);
        }
        .logo-box {
          width: 40px; height: 40px;
          background: var(--orange);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 20px;
        }
        .left-logo span { color: var(--orange); }
        .left-headline {
          margin: auto 0;
          padding: 48px 0;
        }
        .left-tag {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--orange);
          margin-bottom: 20px;
        }
        .left-title {
          font-family: var(--font-display);
          font-size: clamp(2.8rem, 5vw, 4.5rem);
          letter-spacing: 2px;
          line-height: 0.95;
          margin-bottom: 32px;
        }
        .left-title .line2 {
          -webkit-text-stroke: 1.5px rgba(255,255,255,0.25);
          color: transparent;
        }

        .feature-carousel {
          position: relative;
          height: 140px;
          margin-bottom: 40px;
        }
        .feature-slide {
          position: absolute;
          inset: 0;
          background: rgba(255,255,255,0.03);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 24px;
          display: flex;
          align-items: flex-start;
          gap: 16px;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.5s, transform 0.5s;
        }
        .feature-slide.active {
          opacity: 1;
          transform: translateY(0);
        }
        .feature-icon-big {
          font-size: 2.2rem;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .feature-title {
          font-family: var(--font-cond);
          font-size: 1.1rem;
          font-weight: 700;
          letter-spacing: 0.5px;
          margin-bottom: 6px;
        }
        .feature-desc {
          font-size: 0.875rem;
          color: var(--text-muted);
          line-height: 1.6;
          font-weight: 300;
        }
        .carousel-dots {
          display: flex;
          gap: 6px;
        }
        .c-dot {
          width: 24px; height: 3px;
          border-radius: 2px;
          background: rgba(255,255,255,0.12);
          transition: background 0.3s, width 0.3s;
          border: none;
          cursor: pointer;
        }
        .c-dot.active {
          background: var(--orange);
          width: 40px;
        }

        .left-footer {
          display: flex;
          gap: 24px;
        }
        .trust-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .trust-icon {
          width: 30px; height: 30px;
          background: rgba(255,255,255,0.05);
          border: 1px solid var(--border);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          font-size: 14px;
        }

        /* ── RIGHT PANEL ── */
        .right-panel {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px;
          background: var(--bg);
        }
        .form-box {
          width: 100%;
          max-width: 440px;
          animation: slideInRight 0.6s ease both;
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .form-header {
          margin-bottom: 40px;
        }
        .form-hello {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 500;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 8px;
        }
        .form-title {
          font-family: var(--font-display);
          font-size: 2.8rem;
          letter-spacing: 2px;
          line-height: 1;
          margin-bottom: 8px;
        }
        .form-sub {
          color: var(--text-muted);
          font-size: 0.9rem;
          font-weight: 300;
        }
        .form-sub a {
          color: var(--orange);
          font-weight: 600;
          text-decoration: none;
        }

        /* Tabs */
        .tabs {
          display: flex;
          gap: 0;
          background: var(--surface);
          border-radius: 10px;
          padding: 4px;
          margin-bottom: 36px;
        }
        .tab-btn {
          flex: 1;
          padding: 10px;
          border: none;
          border-radius: 8px;
          background: transparent;
          color: var(--text-muted);
          font-family: var(--font-body);
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.25s, color 0.25s;
          letter-spacing: 0.5px;
        }
        .tab-btn.active {
          background: var(--surface2);
          color: var(--text);
        }

        /* Form fields */
        .form-fields {
          display: flex;
          flex-direction: column;
          gap: 18px;
          margin-bottom: 28px;
        }
        .field-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .field-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .field-wrap {
          position: relative;
        }
        .field-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 1rem;
          opacity: 0.5;
          pointer-events: none;
        }
        .field-input {
          width: 100%;
          padding: 13px 16px 13px 46px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text);
          font-family: var(--font-body);
          font-size: 0.95rem;
          font-weight: 400;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .field-input::placeholder { color: #3A4555; }
        .field-input:focus {
          border-color: rgba(255,107,43,0.5);
          box-shadow: 0 0 0 3px rgba(255,107,43,0.08);
        }
        .pw-toggle {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-size: 1rem;
          padding: 4px;
          transition: color 0.2s;
        }
        .pw-toggle:hover { color: var(--orange); }

        .form-options {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 28px;
        }
        .checkbox-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
        }
        .checkbox-wrap input { display: none; }
        .custom-cb {
          width: 18px; height: 18px;
          border: 1.5px solid var(--border);
          border-radius: 5px;
          display: flex; align-items: center; justify-content: center;
          background: var(--surface);
          transition: border-color 0.2s, background 0.2s;
          flex-shrink: 0;
        }
        .checkbox-wrap input:checked + .custom-cb {
          background: var(--orange);
          border-color: var(--orange);
        }
        .custom-cb::after {
          content: '✓';
          font-size: 11px;
          color: white;
          display: none;
        }
        .checkbox-wrap input:checked ~ .custom-cb::after { display: block; }
        .cb-label {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .forgot-link {
          font-size: 0.85rem;
          color: var(--orange);
          text-decoration: none;
          font-weight: 600;
        }
        .forgot-link:hover { text-decoration: underline; }

        .submit-btn {
          width: 100%;
          padding: 15px;
          background: var(--orange);
          border: none;
          border-radius: 10px;
          color: #fff;
          font-family: var(--font-body);
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          letter-spacing: 0.5px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: transform 0.15s, box-shadow 0.15s, filter 0.15s;
          position: relative;
          overflow: hidden;
        }
        .submit-btn::before {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
          animation: shine 2.5s ease infinite;
        }
        @keyframes shine {
          from { left: -100%; }
          to { left: 200%; }
        }
        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px var(--orange-glow);
        }
        .submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .spinner {
          width: 18px; height: 18px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .divider {
          display: flex;
          align-items: center;
          gap: 16px;
          margin: 24px 0;
        }
        .divider-line {
          flex: 1;
          height: 1px;
          background: var(--border);
        }
        .divider-text {
          font-size: 0.78rem;
          color: var(--text-muted);
          font-weight: 600;
          letter-spacing: 1px;
        }

        .social-btns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .social-btn {
          padding: 11px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text);
          font-family: var(--font-body);
          font-size: 0.85rem;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: border-color 0.2s, background 0.2s;
        }
        .social-btn:hover {
          border-color: rgba(255,255,255,0.2);
          background: var(--surface2);
        }

        .back-home {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--text-muted);
          text-decoration: none;
          font-size: 0.85rem;
          margin-top: 32px;
          transition: color 0.2s;
          font-weight: 500;
        }
        .back-home:hover { color: var(--orange); }

        @media (max-width: 900px) {
          .login-page { grid-template-columns: 1fr; }
          .left-panel { display: none; }
          .right-panel { padding: 40px 24px; }
        }
      `}</style>

      <div className="login-page">
        {/* LEFT */}
        <div className="left-panel">
          <div className="left-bg" />
          <div className="grid-overlay" />
          {PARTICLES.map((p) => (
            <div
              key={p.id}
              className="particle"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                animationDelay: p.delay,
                animationDuration: p.duration,
              }}
            />
          ))}

          <div className="left-content">
            <Link to="/" className="left-logo">
              <div className="logo-box">🚛</div>
              TRANS<span>AXIS</span>
            </Link>

            <div className="left-headline">
              <div className="left-tag">Transport Intelligence</div>
              <h2 className="left-title">
                COMMAND<br />
                <span className="line2">YOUR FLEET</span>
              </h2>

              <div className="feature-carousel">
                {panels.map((p, i) => (
                  <div key={i} className={`feature-slide ${step === i ? "active" : ""}`}>
                    <div className="feature-icon-big">{p.icon}</div>
                    <div>
                      <div className="feature-title">{p.title}</div>
                      <div className="feature-desc">{p.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="carousel-dots">
                {panels.map((_, i) => (
                  <button key={i} className={`c-dot ${step === i ? "active" : ""}`} onClick={() => setStep(i)} />
                ))}
              </div>
            </div>

            <div className="left-footer">
              <div className="trust-badge">
                <div className="trust-icon">🔒</div>
                Bank-grade encryption
              </div>
              <div className="trust-badge">
                <div className="trust-icon">⚡</div>
                99.9% uptime SLA
              </div>
              <div className="trust-badge">
                <div className="trust-icon">🌍</div>
                340+ cities
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="right-panel">
          <div className="form-box">
            <div className="form-header">
              <div className="form-hello">Welcome</div>
              <h1 className="form-title">
                {tab === "login" ? "SIGN IN" : "JOIN US"}
              </h1>
              <p className="form-sub">
                {tab === "login"
                  ? <>Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); setTab("register"); }}>Create one</a></>
                  : <>Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); setTab("login"); }}>Sign in</a></>
                }
              </p>
            </div>

            <div className="tabs">
              <button className={`tab-btn ${tab === "login" ? "active" : ""}`} onClick={() => setTab("login")}>Sign In</button>
              <button className={`tab-btn ${tab === "register" ? "active" : ""}`} onClick={() => setTab("register")}>Register</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-fields">
                {tab === "register" && (
                  <>
                    <div className="field-group">
                      <label className="field-label">Full Name</label>
                      <div className="field-wrap">
                        <span className="field-icon">👤</span>
                        <input
                          className="field-input"
                          name="name"
                          type="text"
                          placeholder="Hamza Bilal"
                          value={form.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="field-group">
                      <label className="field-label">Company Name</label>
                      <div className="field-wrap">
                        <span className="field-icon">🏢</span>
                        <input
                          className="field-input"
                          name="company"
                          type="text"
                          placeholder="Your Transport Co."
                          value={form.company}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  </>
                )}
                <div className="field-group">
                  <label className="field-label">Email Address</label>
                  <div className="field-wrap">
                    <span className="field-icon">✉️</span>
                    <input
                      className="field-input"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="field-group">
                  <label className="field-label">Password</label>
                  <div className="field-wrap">
                    <span className="field-icon">🔒</span>
                    <input
                      className="field-input"
                      name="password"
                      type={show ? "text" : "password"}
                      placeholder="••••••••"
                      value={form.password}
                      onChange={handleChange}
                      required
                    />
                    <button type="button" className="pw-toggle" onClick={() => setShow(!show)}>
                      {show ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>
              </div>

              {tab === "login" && (
                <div className="form-options">
                  <label className="checkbox-wrap">
                    <input type="checkbox" />
                    <div className="custom-cb" />
                    <span className="cb-label">Remember me</span>
                  </label>
                  <a href="#" className="forgot-link">Forgot password?</a>
                </div>
              )}

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? (
                  <>
                    <div className="spinner" />
                    {tab === "login" ? "Signing in..." : "Creating account..."}
                  </>
                ) : (
                  <>{tab === "login" ? "Sign In →" : "Create Account →"}</>
                )}
              </button>
            </form>

            <div className="divider">
              <div className="divider-line" />
              <div className="divider-text">OR</div>
              <div className="divider-line" />
            </div>

            <div className="social-btns">
              <button className="social-btn">
                <span>G</span> Google
              </button>
              <button className="social-btn">
                <span>in</span> LinkedIn
              </button>
            </div>

            <Link to="/" className="back-home">← Back to Home</Link>
          </div>
        </div>
      </div>
    </>
  );
}