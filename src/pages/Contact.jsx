import { useState } from "react";
import { Link } from "react-router-dom";

const OFFICES = [
  { city: "Lahore", country: "Pakistan", address: "14 Main Boulevard, Gulberg III", phone: "+92 42 3571 0000", flag: "🇵🇰" },
  { city: "Karachi", country: "Pakistan", address: "Block 7, Clifton Centre, PECHS", phone: "+92 21 3456 7890", flag: "🇵🇰" },
  { city: "Dubai", country: "UAE", address: "Level 12, DIFC Gate Avenue", phone: "+971 4 321 0000", flag: "🇦🇪" },
];

const FAQS = [
  { q: "How long does onboarding take?", a: "Most fleets are live within 48 hours. Our team handles device installation and data migration end to end." },
  { q: "Is there a minimum fleet size?", a: "No. TransAxis serves operators with as few as 5 vehicles and enterprise fleets with 5,000+." },
  { q: "Do you support Shariah-compliant billing?", a: "Yes, we offer Murabaha-based financing for hardware and halal billing structures for all PKR invoices." },
  { q: "What integrations are available?", a: "We integrate with SAP, Oracle, QuickBooks, WhatsApp alerts, and Pakistan's top ERP platforms out of the box." },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", fleet: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1800);
  };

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
          --orange-glow: rgba(255, 107, 43, 0.25);
          --cyan: #00D4AA;
          --font-display: 'Bebas Neue', sans-serif;
          --font-cond: 'Barlow Condensed', sans-serif;
          --font-body: 'Barlow', sans-serif;
        }

        body {
          background: var(--bg);
          color: var(--text);
          font-family: var(--font-body);
          overflow-x: hidden;
        }

        /* NAVBAR */
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 48px;
          height: 70px;
          background: rgba(10, 12, 15, 0.92);
          backdrop-filter: blur(16px);
          box-shadow: 0 1px 0 var(--border);
        }
        .nav-logo {
          font-family: var(--font-display);
          font-size: 2rem;
          letter-spacing: 2px;
          color: var(--text);
          text-decoration: none;
          display: flex; align-items: center; gap: 10px;
        }
        .nav-logo span { color: var(--orange); }
        .logo-box {
          width: 36px; height: 36px;
          background: var(--orange);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px;
        }
        .nav-links {
          display: flex; gap: 36px; list-style: none;
        }
        .nav-links a {
          color: var(--text-muted);
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 500;
          transition: color 0.2s;
        }
        .nav-links a:hover, .nav-links a.active { color: var(--orange); }
        .nav-cta { display: flex; gap: 12px; }
        .btn-outline {
          padding: 9px 22px;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 6px;
          color: var(--text);
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          transition: border-color 0.2s;
        }
        .btn-outline:hover { border-color: var(--orange); }
        .btn-primary {
          padding: 9px 22px;
          background: var(--orange);
          border-radius: 6px;
          color: #fff;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 600;
          transition: filter 0.2s;
        }
        .btn-primary:hover { filter: brightness(1.1); }

        /* HERO */
        .contact-hero {
          padding: 160px 48px 80px;
          max-width: 1400px;
          margin: 0 auto;
          position: relative;
        }
        .hero-bg-text {
          position: absolute;
          top: 100px;
          right: -20px;
          font-family: var(--font-display);
          font-size: clamp(8rem, 18vw, 16rem);
          color: rgba(255,255,255,0.018);
          letter-spacing: 4px;
          pointer-events: none;
          line-height: 1;
          white-space: nowrap;
        }
        .hero-grid-cols {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: end;
          position: relative;
          z-index: 1;
        }
        .hero-tag {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--orange);
          margin-bottom: 16px;
        }
        .hero-title {
          font-family: var(--font-display);
          font-size: clamp(3rem, 7vw, 6rem);
          letter-spacing: 2px;
          line-height: 0.95;
          margin-bottom: 24px;
        }
        .hero-title .accent { color: var(--orange); }
        .hero-sub {
          font-size: 1rem;
          color: var(--text-muted);
          line-height: 1.7;
          font-weight: 300;
          max-width: 420px;
        }
        .hero-channels {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .channel-card {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 20px 24px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          text-decoration: none;
          color: var(--text);
          transition: border-color 0.25s, background 0.25s, transform 0.2s;
          animation: fadeInUp 0.5s ease both;
        }
        .channel-card:nth-child(1) { animation-delay: 0.1s; }
        .channel-card:nth-child(2) { animation-delay: 0.2s; }
        .channel-card:nth-child(3) { animation-delay: 0.3s; }
        .channel-card:hover {
          border-color: rgba(255,107,43,0.3);
          background: var(--surface2);
          transform: translateX(4px);
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .channel-icon-wrap {
          width: 48px; height: 48px;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.5rem;
          flex-shrink: 0;
        }
        .channel-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 600;
          margin-bottom: 4px;
        }
        .channel-value {
          font-family: var(--font-cond);
          font-size: 1.1rem;
          font-weight: 700;
          letter-spacing: 0.5px;
        }
        .channel-arrow {
          margin-left: auto;
          color: var(--text-muted);
          font-size: 1.1rem;
          transition: transform 0.2s, color 0.2s;
        }
        .channel-card:hover .channel-arrow {
          transform: translateX(4px);
          color: var(--orange);
        }
        .response-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          background: rgba(0,212,170,0.1);
          border-radius: 100px;
          font-size: 0.72rem;
          color: var(--cyan);
          font-weight: 600;
          letter-spacing: 0.5px;
          margin-top: 4px;
        }
        .dot-live {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: var(--cyan);
          animation: blink 1.5s ease-in-out infinite;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.2; }
        }

        /* MAIN GRID */
        .contact-main {
          padding: 0 48px 100px;
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 60px;
        }

        /* FORM */
        .form-section {}
        .section-tag {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--orange);
          margin-bottom: 12px;
        }
        .form-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 48px;
          margin-top: 24px;
          position: relative;
          overflow: hidden;
        }
        .form-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          right: 0; height: 3px;
          background: linear-gradient(90deg, var(--orange), var(--cyan));
        }
        .success-state {
          text-align: center;
          padding: 48px 0;
          animation: pop-in 0.5s cubic-bezier(0.34,1.56,0.64,1) both;
        }
        @keyframes pop-in {
          from { opacity: 0; transform: scale(0.7); }
          to { opacity: 1; transform: scale(1); }
        }
        .success-icon {
          font-size: 4rem;
          margin-bottom: 20px;
          filter: drop-shadow(0 0 20px rgba(0,212,170,0.4));
        }
        .success-title {
          font-family: var(--font-display);
          font-size: 2.5rem;
          letter-spacing: 2px;
          color: var(--cyan);
          margin-bottom: 12px;
        }
        .success-sub {
          color: var(--text-muted);
          font-size: 0.95rem;
          font-weight: 300;
          line-height: 1.6;
          margin-bottom: 32px;
        }
        .fields-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 20px;
        }
        .field-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .field-group.full { grid-column: 1 / -1; }
        .field-label {
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .field-wrap { position: relative; }
        .field-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.95rem;
          opacity: 0.5;
          pointer-events: none;
        }
        .field-input, .field-select, .field-textarea {
          width: 100%;
          padding: 12px 16px 12px 46px;
          background: var(--surface2);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text);
          font-family: var(--font-body);
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .field-select { appearance: none; cursor: pointer; }
        .field-textarea {
          padding: 14px 16px 14px 46px;
          resize: vertical;
          min-height: 120px;
          line-height: 1.6;
        }
        .field-input::placeholder, .field-textarea::placeholder { color: #3A4555; }
        .field-input:focus, .field-select:focus, .field-textarea:focus {
          border-color: rgba(255,107,43,0.5);
          box-shadow: 0 0 0 3px rgba(255,107,43,0.07);
        }
        .select-wrap::after {
          content: '▾';
          position: absolute;
          right: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
        }
        .submit-row {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-top: 8px;
        }
        .submit-btn {
          padding: 14px 32px;
          background: var(--orange);
          border: none;
          border-radius: 10px;
          color: #fff;
          font-family: var(--font-body);
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          display: flex; align-items: center; gap: 8px;
          transition: transform 0.15s, box-shadow 0.15s;
          letter-spacing: 0.5px;
        }
        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px var(--orange-glow);
        }
        .submit-btn:disabled { opacity: 0.7; cursor: not-allowed; }
        .spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .submit-note {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 300;
        }

        /* SIDEBAR */
        .sidebar {}
        .offices-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 24px;
          margin-bottom: 48px;
        }
        .office-card {
          padding: 22px 24px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          transition: border-color 0.2s, background 0.2s;
        }
        .office-card:hover {
          border-color: rgba(255,107,43,0.2);
          background: var(--surface2);
        }
        .office-top {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }
        .office-flag { font-size: 1.5rem; }
        .office-city {
          font-family: var(--font-cond);
          font-size: 1.1rem;
          font-weight: 700;
          letter-spacing: 0.5px;
        }
        .office-country {
          font-size: 0.78rem;
          color: var(--text-muted);
          margin-left: 4px;
          font-weight: 400;
        }
        .office-details {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .office-detail {
          font-size: 0.85rem;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .office-detail-icon { font-size: 0.9rem; }

        /* FAQ */
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 24px;
        }
        .faq-item {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          transition: border-color 0.2s;
        }
        .faq-item.open { border-color: rgba(255,107,43,0.25); }
        .faq-question {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 20px;
          cursor: pointer;
          font-weight: 600;
          font-size: 0.9rem;
          transition: color 0.2s;
          gap: 12px;
        }
        .faq-item.open .faq-question { color: var(--orange); }
        .faq-chevron {
          font-size: 0.8rem;
          color: var(--text-muted);
          transition: transform 0.3s;
          flex-shrink: 0;
        }
        .faq-item.open .faq-chevron { transform: rotate(180deg); color: var(--orange); }
        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.35s ease, padding 0.35s;
          padding: 0 20px;
        }
        .faq-item.open .faq-answer {
          max-height: 200px;
          padding: 0 20px 18px;
        }
        .faq-answer p {
          font-size: 0.875rem;
          color: var(--text-muted);
          line-height: 1.7;
          font-weight: 300;
        }

        /* FOOTER */
        .footer {
          background: var(--surface);
          border-top: 1px solid var(--border);
          padding: 32px 48px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }
        .footer-logo {
          font-family: var(--font-display);
          font-size: 1.6rem;
          letter-spacing: 2px;
        }
        .footer-logo span { color: var(--orange); }
        .footer-copy { font-size: 0.8rem; color: var(--text-muted); }

        @media (max-width: 1100px) {
          .hero-grid-cols { grid-template-columns: 1fr; gap: 48px; }
          .contact-main { grid-template-columns: 1fr; }
          .fields-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 768px) {
          .navbar { padding: 0 24px; }
          .nav-links { display: none; }
          .contact-hero { padding: 100px 24px 60px; }
          .contact-main { padding: 0 24px 80px; }
          .form-card { padding: 28px 24px; }
          .footer { padding: 24px; }
        }
      `}</style>

      {/* NAVBAR */}
      <nav className="navbar">
        <Link to="/" className="nav-logo">
          <div className="logo-box">🚛</div>
          TRANS<span>AXIS</span>
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/#services">Services</Link></li>
          <li><Link to="/contact" className="active">Contact</Link></li>
          <li><Link to="/login">Sign In</Link></li>
        </ul>
        <div className="nav-cta">
          <Link to="/login" className="btn-outline">Sign In</Link>
          <Link to="/login" className="btn-primary">Get Started</Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="contact-hero">
        <div className="hero-bg-text">CONTACT</div>
        <div className="hero-grid-cols">
          <div>
            <div className="hero-tag">Get In Touch</div>
            <h1 className="hero-title">
              LET'S BUILD<br />
              SOMETHING<br />
              <span className="accent">GREAT</span>
            </h1>
            <p className="hero-sub">
              Whether you're a 10-truck operator or running a 2,000-vehicle fleet — our team is ready to build the right solution for you.
            </p>
          </div>
          <div className="hero-channels">
            <a href="mailto:hello@transaxis.io" className="channel-card">
              <div className="channel-icon-wrap" style={{ background: "rgba(255,107,43,0.12)" }}>✉️</div>
              <div>
                <div className="channel-label">Email Us</div>
                <div className="channel-value">hello@transaxis.io</div>
                <div className="response-badge"><div className="dot-live" />Replies in 2–4 hours</div>
              </div>
              <div className="channel-arrow">→</div>
            </a>
            <a href="tel:+924235710000" className="channel-card">
              <div className="channel-icon-wrap" style={{ background: "rgba(0,212,170,0.1)" }}>📞</div>
              <div>
                <div className="channel-label">Call Us</div>
                <div className="channel-value">+92 42 3571 0000</div>
                <div className="response-badge" style={{ background: "rgba(255,107,43,0.1)", color: "var(--orange)" }}>
                  <div className="dot-live" style={{ background: "var(--orange)" }} />
                  Mon–Fri, 9AM–6PM PKT
                </div>
              </div>
              <div className="channel-arrow">→</div>
            </a>
            <a href="#" className="channel-card">
              <div className="channel-icon-wrap" style={{ background: "rgba(79,142,247,0.1)" }}>💬</div>
              <div>
                <div className="channel-label">Live Chat</div>
                <div className="channel-value">Start a conversation</div>
                <div className="response-badge" style={{ background: "rgba(79,142,247,0.1)", color: "#4F8EF7" }}>
                  <div className="dot-live" style={{ background: "#4F8EF7" }} />
                  Available now
                </div>
              </div>
              <div className="channel-arrow">→</div>
            </a>
          </div>
        </div>
      </section>

      {/* MAIN */}
      <div className="contact-main">
        {/* FORM */}
        <div className="form-section">
          <div className="section-tag">Send a Message</div>
          <div className="form-card">
            {sent ? (
              <div className="success-state">
                <div className="success-icon">✅</div>
                <div className="success-title">MESSAGE SENT!</div>
                <p className="success-sub">
                  Thank you for reaching out. A TransAxis specialist will contact you within 4 business hours.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", company: "", fleet: "", message: "" }); }}
                  style={{
                    padding: "12px 28px",
                    background: "var(--orange)",
                    border: "none",
                    borderRadius: "10px",
                    color: "#fff",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    letterSpacing: "0.5px",
                  }}
                >
                  Send Another →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="fields-grid">
                  <div className="field-group">
                    <label className="field-label">Full Name *</label>
                    <div className="field-wrap">
                      <span className="field-icon">👤</span>
                      <input className="field-input" name="name" type="text" placeholder="Hamza Bilal" value={form.name} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="field-group">
                    <label className="field-label">Email Address *</label>
                    <div className="field-wrap">
                      <span className="field-icon">✉️</span>
                      <input className="field-input" name="email" type="email" placeholder="you@company.com" value={form.email} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="field-group">
                    <label className="field-label">Company Name</label>
                    <div className="field-wrap">
                      <span className="field-icon">🏢</span>
                      <input className="field-input" name="company" type="text" placeholder="Your Transport Co." value={form.company} onChange={handleChange} />
                    </div>
                  </div>
                  <div className="field-group">
                    <label className="field-label">Fleet Size</label>
                    <div className="field-wrap select-wrap">
                      <span className="field-icon">🚛</span>
                      <select className="field-select" name="fleet" value={form.fleet} onChange={handleChange}>
                        <option value="">Select fleet size</option>
                        <option value="1-10">1 – 10 vehicles</option>
                        <option value="11-50">11 – 50 vehicles</option>
                        <option value="51-200">51 – 200 vehicles</option>
                        <option value="201-500">201 – 500 vehicles</option>
                        <option value="500+">500+ vehicles</option>
                      </select>
                    </div>
                  </div>
                  <div className="field-group full">
                    <label className="field-label">Your Message *</label>
                    <div className="field-wrap">
                      <span className="field-icon" style={{ top: "20px" }}>💬</span>
                      <textarea
                        className="field-textarea"
                        name="message"
                        placeholder="Tell us about your fleet, challenges, or what you'd like to achieve..."
                        value={form.message}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>
                <div className="submit-row">
                  <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? <><div className="spinner" /> Sending...</> : "Send Message →"}
                  </button>
                  <p className="submit-note">We'll respond within 4 business hours.</p>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* SIDEBAR */}
        <div className="sidebar">
          <div className="section-tag">Our Offices</div>
          <div className="offices-list">
            {OFFICES.map((o, i) => (
              <div key={i} className="office-card">
                <div className="office-top">
                  <div className="office-flag">{o.flag}</div>
                  <div>
                    <span className="office-city">{o.city}</span>
                    <span className="office-country">{o.country}</span>
                  </div>
                </div>
                <div className="office-details">
                  <div className="office-detail">
                    <span className="office-detail-icon">📍</span>
                    {o.address}
                  </div>
                  <div className="office-detail">
                    <span className="office-detail-icon">📞</span>
                    {o.phone}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="section-tag">FAQs</div>
          <div className="faq-list">
            {FAQS.map((faq, i) => (
              <div key={i} className={`faq-item ${openFaq === i ? "open" : ""}`}>
                <div className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {faq.q}
                  <span className="faq-chevron">▼</span>
                </div>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-logo">TRANS<span>AXIS</span></div>
        <div className="footer-copy">© 2025 TransAxis. All rights reserved.</div>
      </footer>
    </>
  );
}