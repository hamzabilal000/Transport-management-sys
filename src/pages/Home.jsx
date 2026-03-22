import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const STATS = [
  { value: "12K+", label: "Active Vehicles" },
  { value: "98%", label: "On-Time Delivery" },
  { value: "340+", label: "Cities Covered" },
  { value: "4.9★", label: "Client Rating" },
];

const SERVICES = [
  {
    icon: "🚛",
    title: "Fleet Management",
    desc: "Real-time GPS tracking, fuel monitoring, and predictive maintenance across your entire fleet.",
    color: "#FF6B2B",
  },
  {
    icon: "📦",
    title: "Cargo Logistics",
    desc: "End-to-end cargo handling with smart load optimization and automated dispatch scheduling.",
    color: "#00D4AA",
  },
  {
    icon: "🛣️",
    title: "Route Optimization",
    desc: "AI-powered routing reduces fuel costs by up to 30% with live traffic and weather data.",
    color: "#4F8EF7",
  },
  {
    icon: "📊",
    title: "Analytics Dashboard",
    desc: "Comprehensive KPIs, driver performance, and cost analytics in one unified command center.",
    color: "#FFD93D",
  },
  {
    icon: "🔒",
    title: "Compliance & Safety",
    desc: "Automated compliance checks, driver hour tracking, and incident reporting made effortless.",
    color: "#FF4D6D",
  },
  {
    icon: "🔗",
    title: "API Integration",
    desc: "Seamlessly connect with ERP, WMS, and third-party logistics platforms via REST APIs.",
    color: "#C77DFF",
  },
];

const TESTIMONIALS = [
  {
    name: "Adnan Mirza",
    role: "Head of Logistics, PakFreight Co.",
    text: "TransAxis cut our fuel costs by 28% in the first quarter. The route optimization alone paid for the entire system.",
    avatar: "AM",
  },
  {
    name: "Sara Khalid",
    role: "Operations Director, SwiftMove",
    text: "Managing 500 vehicles used to be chaos. Now our dispatchers handle everything from one screen. Game changer.",
    avatar: "SK",
  },
  {
    name: "Bilal Chaudhry",
    role: "CEO, NorthStar Transport",
    text: "Real-time tracking and compliance automation have made us the most reliable carrier in the region.",
    avatar: "BC",
  },
];

function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    const isDecimal = target.toString().includes(".");
    const num = parseFloat(target);
    const step = num / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= num) {
        setCount(num);
        clearInterval(timer);
      } else {
        setCount(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [start, target, duration]);
  return count;
}

function StatCard({ value, label, animate }) {
  const numStr = value.replace(/[^0-9.]/g, "");
  const suffix = value.replace(/[0-9.]/g, "");
  const counted = useCounter(parseFloat(numStr), 1800, animate);
  return (
    <div className="stat-card">
      <div className="stat-value">
        {animate ? counted : numStr}{suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const statsRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true); },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((p) => (p + 1) % TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Animated truck positions
  const trucks = [
    { top: "18%", delay: "0s", duration: "18s" },
    { top: "45%", delay: "6s", duration: "22s" },
    { top: "72%", delay: "12s", duration: "15s" },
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
          --orange-glow: rgba(255, 107, 43, 0.25);
          --cyan: #00D4AA;
          --blue: #4F8EF7;
          --font-display: 'Bebas Neue', sans-serif;
          --font-cond: 'Barlow Condensed', sans-serif;
          --font-body: 'Barlow', sans-serif;
        }

        html { scroll-behavior: smooth; }

        body {
          background: var(--bg);
          color: var(--text);
          font-family: var(--font-body);
          overflow-x: hidden;
        }

        /* ── NAVBAR ── */
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 48px;
          height: 70px;
          transition: background 0.4s, backdrop-filter 0.4s, box-shadow 0.4s;
        }
        .navbar.scrolled {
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
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .nav-logo span { color: var(--orange); }
        .nav-logo-icon {
          width: 36px; height: 36px;
          background: var(--orange);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px;
        }
        .nav-links {
          display: flex;
          gap: 36px;
          list-style: none;
        }
        .nav-links a {
          color: var(--text-muted);
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 500;
          letter-spacing: 0.5px;
          transition: color 0.2s;
          position: relative;
        }
        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -4px; left: 0; right: 0;
          height: 2px;
          background: var(--orange);
          transform: scaleX(0);
          transition: transform 0.25s;
          transform-origin: left;
        }
        .nav-links a:hover { color: var(--text); }
        .nav-links a:hover::after { transform: scaleX(1); }
        .nav-cta {
          display: flex; gap: 12px; align-items: center;
        }
        .btn-outline {
          padding: 9px 22px;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 6px;
          color: var(--text);
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          transition: border-color 0.2s, background 0.2s;
        }
        .btn-outline:hover {
          border-color: var(--orange);
          background: rgba(255,107,43,0.08);
        }
        .btn-primary {
          padding: 9px 22px;
          background: var(--orange);
          border-radius: 6px;
          color: #fff;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 600;
          transition: transform 0.15s, box-shadow 0.15s, filter 0.15s;
        }
        .btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px var(--orange-glow);
          filter: brightness(1.1);
        }
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 8px;
        }
        .hamburger span {
          display: block;
          width: 24px; height: 2px;
          background: var(--text);
          border-radius: 2px;
          transition: transform 0.3s, opacity 0.3s;
        }

        /* ── HERO ── */
        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 120px 48px 80px;
          position: relative;
          overflow: hidden;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,107,43,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,107,43,0.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 80% 60% at 50% 100%, transparent 0%, black 70%);
        }
        .hero-glow {
          position: absolute;
          top: -200px; right: -100px;
          width: 700px; height: 700px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,107,43,0.12) 0%, transparent 70%);
          animation: pulse-glow 6s ease-in-out infinite;
        }
        .hero-glow2 {
          position: absolute;
          bottom: -100px; left: -200px;
          width: 500px; height: 500px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(79,142,247,0.08) 0%, transparent 70%);
          animation: pulse-glow 8s ease-in-out infinite 2s;
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }

        /* Road */
        .road {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 120px;
          background: linear-gradient(to bottom, transparent, rgba(255,107,43,0.03) 50%, rgba(0,0,0,0.4));
          overflow: hidden;
        }
        .road-line {
          position: absolute;
          bottom: 52px;
          height: 3px;
          width: 100%;
          background: repeating-linear-gradient(
            90deg,
            rgba(255,107,43,0.5) 0px, rgba(255,107,43,0.5) 60px,
            transparent 60px, transparent 120px
          );
          animation: road-move 2s linear infinite;
        }
        @keyframes road-move {
          from { background-position: 0 0; }
          to { background-position: -120px 0; }
        }

        /* Trucks */
        .truck-lane {
          position: absolute;
          right: -120px;
          width: 80px;
          animation: drive-truck linear infinite;
        }
        .truck-icon {
          font-size: 2.5rem;
          filter: drop-shadow(0 0 8px rgba(255,107,43,0.4));
          animation: truck-bob 0.5s ease-in-out infinite alternate;
        }
        @keyframes drive-truck {
          from { right: -120px; }
          to { right: 110%; }
        }
        @keyframes truck-bob {
          from { transform: translateY(0); }
          to { transform: translateY(-3px); }
        }

        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 700px;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          background: rgba(255,107,43,0.1);
          border: 1px solid rgba(255,107,43,0.25);
          border-radius: 100px;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--orange);
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 28px;
          animation: fadeInUp 0.6s ease both;
        }
        .badge-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--orange);
          animation: blink 1.5s ease-in-out infinite;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.2; }
        }
        .hero-title {
          font-family: var(--font-display);
          font-size: clamp(3.5rem, 8vw, 7rem);
          line-height: 0.95;
          letter-spacing: 2px;
          margin-bottom: 24px;
          animation: fadeInUp 0.6s ease 0.1s both;
        }
        .hero-title .accent { color: var(--orange); }
        .hero-title .outline {
          -webkit-text-stroke: 2px rgba(255,255,255,0.3);
          color: transparent;
        }
        .hero-sub {
          font-size: 1.1rem;
          color: var(--text-muted);
          line-height: 1.7;
          max-width: 520px;
          margin-bottom: 40px;
          font-weight: 300;
          animation: fadeInUp 0.6s ease 0.2s both;
        }
        .hero-actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          animation: fadeInUp 0.6s ease 0.3s both;
        }
        .btn-hero {
          padding: 14px 32px;
          background: var(--orange);
          border-radius: 8px;
          color: #fff;
          text-decoration: none;
          font-size: 1rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: transform 0.15s, box-shadow 0.15s;
          letter-spacing: 0.5px;
        }
        .btn-hero:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px var(--orange-glow);
        }
        .btn-hero-ghost {
          padding: 14px 32px;
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 8px;
          color: var(--text);
          text-decoration: none;
          font-size: 1rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: border-color 0.2s, background 0.2s;
        }
        .btn-hero-ghost:hover {
          border-color: var(--cyan);
          background: rgba(0,212,170,0.07);
          color: var(--cyan);
        }

        /* Float cards */
        .hero-float {
          position: absolute;
          right: 8%;
          top: 50%;
          transform: translateY(-50%);
          z-index: 1;
          display: flex;
          flex-direction: column;
          gap: 16px;
          animation: fadeInRight 0.8s ease 0.4s both;
        }
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateY(-50%) translateX(40px); }
          to { opacity: 1; transform: translateY(-50%) translateX(0); }
        }
        .float-card {
          background: var(--surface2);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 16px 20px;
          min-width: 200px;
          animation: float-bob 4s ease-in-out infinite;
          backdrop-filter: blur(10px);
        }
        .float-card:nth-child(2) { animation-delay: 1.5s; margin-left: 30px; }
        .float-card:nth-child(3) { animation-delay: 3s; }
        @keyframes float-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .float-card-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }
        .float-card-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: var(--cyan);
          box-shadow: 0 0 8px var(--cyan);
        }
        .float-card-title {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 600;
        }
        .float-card-value {
          font-family: var(--font-cond);
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--text);
          letter-spacing: 1px;
        }
        .float-card-value span {
          font-size: 0.85rem;
          color: var(--cyan);
          font-family: var(--font-body);
          font-weight: 600;
          margin-left: 4px;
        }
        .progress-bar {
          height: 4px;
          background: rgba(255,255,255,0.08);
          border-radius: 4px;
          margin-top: 10px;
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          border-radius: 4px;
          background: linear-gradient(90deg, var(--orange), var(--cyan));
          animation: progress-load 2s ease 1s both;
        }
        @keyframes progress-load {
          from { width: 0%; }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* ── STATS ── */
        .stats-section {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: var(--border);
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
        }
        .stat-card {
          padding: 48px 32px;
          background: var(--surface);
          text-align: center;
          transition: background 0.3s;
        }
        .stat-card:hover { background: var(--surface2); }
        .stat-value {
          font-family: var(--font-display);
          font-size: 3.5rem;
          letter-spacing: 2px;
          color: var(--orange);
          line-height: 1;
          margin-bottom: 8px;
        }
        .stat-label {
          font-size: 0.9rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1.5px;
          font-weight: 600;
        }

        /* ── SERVICES ── */
        .section {
          padding: 100px 48px;
          max-width: 1400px;
          margin: 0 auto;
        }
        .section-tag {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--orange);
          margin-bottom: 16px;
        }
        .section-title {
          font-family: var(--font-display);
          font-size: clamp(2.5rem, 5vw, 4rem);
          letter-spacing: 2px;
          line-height: 1;
          margin-bottom: 16px;
        }
        .section-sub {
          color: var(--text-muted);
          font-size: 1rem;
          font-weight: 300;
          max-width: 480px;
          line-height: 1.7;
          margin-bottom: 64px;
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border);
          border-radius: 16px;
          overflow: hidden;
        }
        .service-card {
          padding: 40px 32px;
          background: var(--surface);
          transition: background 0.3s, transform 0.2s;
          cursor: default;
          position: relative;
          overflow: hidden;
        }
        .service-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 0% 0%, var(--card-color) 0%, transparent 60%);
          opacity: 0;
          transition: opacity 0.4s;
        }
        .service-card:hover::before { opacity: 0.08; }
        .service-card:hover { background: var(--surface2); }
        .service-icon {
          font-size: 2.5rem;
          margin-bottom: 20px;
          display: block;
          filter: drop-shadow(0 0 12px var(--card-color));
        }
        .service-title {
          font-family: var(--font-cond);
          font-size: 1.3rem;
          font-weight: 700;
          letter-spacing: 0.5px;
          margin-bottom: 12px;
          color: var(--text);
        }
        .service-desc {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.7;
          font-weight: 300;
        }
        .service-arrow {
          position: absolute;
          bottom: 24px; right: 28px;
          color: var(--text-muted);
          font-size: 1.2rem;
          transition: transform 0.2s, color 0.2s;
        }
        .service-card:hover .service-arrow {
          transform: translate(4px, -4px);
          color: var(--orange);
        }

        /* ── HOW IT WORKS ── */
        .how-section {
          padding: 100px 48px;
          background: var(--surface);
          position: relative;
          overflow: hidden;
        }
        .how-section::before {
          content: 'HOW IT WORKS';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-family: var(--font-display);
          font-size: clamp(6rem, 15vw, 14rem);
          color: rgba(255,255,255,0.015);
          white-space: nowrap;
          letter-spacing: 8px;
          pointer-events: none;
          z-index: 0;
        }
        .how-inner {
          max-width: 1400px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }
        .steps-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 48px;
          margin-top: 64px;
          position: relative;
        }
        .steps-grid::before {
          content: '';
          position: absolute;
          top: 36px;
          left: calc(12.5% + 24px);
          right: calc(12.5% + 24px);
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--orange), transparent);
        }
        .step-card {
          text-align: center;
          position: relative;
        }
        .step-num {
          width: 72px; height: 72px;
          border-radius: 50%;
          border: 2px solid var(--orange);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-display);
          font-size: 1.8rem;
          color: var(--orange);
          margin: 0 auto 24px;
          background: var(--bg);
          position: relative;
          z-index: 1;
          transition: background 0.3s, box-shadow 0.3s;
        }
        .step-card:hover .step-num {
          background: var(--orange);
          color: #fff;
          box-shadow: 0 0 30px var(--orange-glow);
        }
        .step-title {
          font-family: var(--font-cond);
          font-size: 1.1rem;
          font-weight: 700;
          letter-spacing: 0.5px;
          margin-bottom: 12px;
        }
        .step-desc {
          font-size: 0.875rem;
          color: var(--text-muted);
          line-height: 1.7;
          font-weight: 300;
        }

        /* ── TESTIMONIALS ── */
        .testimonials-section {
          padding: 100px 48px;
          max-width: 1400px;
          margin: 0 auto;
        }
        .testimonials-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }
        .testimonial-display {
          position: relative;
        }
        .testimonial-card-wrap {
          position: relative;
          height: 280px;
        }
        .testimonial-card {
          position: absolute;
          inset: 0;
          background: var(--surface2);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 40px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.5s, transform 0.5s;
        }
        .testimonial-card.active {
          opacity: 1;
          transform: translateY(0);
        }
        .testimonial-quote {
          font-size: 3rem;
          color: var(--orange);
          line-height: 1;
          margin-bottom: 16px;
          font-family: serif;
        }
        .testimonial-text {
          font-size: 1rem;
          color: var(--text);
          line-height: 1.7;
          font-weight: 300;
          flex: 1;
        }
        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 24px;
        }
        .author-avatar {
          width: 46px; height: 46px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--orange), #ff9a4a);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.9rem;
          color: #fff;
          flex-shrink: 0;
        }
        .author-name {
          font-weight: 600;
          font-size: 0.95rem;
        }
        .author-role {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-top: 2px;
        }
        .testimonial-dots {
          display: flex;
          gap: 8px;
          margin-top: 24px;
        }
        .t-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,0.15);
          cursor: pointer;
          transition: background 0.3s, transform 0.3s;
          border: none;
        }
        .t-dot.active {
          background: var(--orange);
          transform: scale(1.3);
        }

        /* ── CTA ── */
        .cta-section {
          padding: 120px 48px;
          background: linear-gradient(135deg, rgba(255,107,43,0.08) 0%, transparent 50%, rgba(79,142,247,0.06) 100%);
          border-top: 1px solid var(--border);
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .cta-section::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          border: 1px solid rgba(255,107,43,0.08);
          transform: translate(-50%, -50%);
          animation: expand-ring 4s linear infinite;
        }
        .cta-section::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          border: 1px solid rgba(255,107,43,0.12);
          transform: translate(-50%, -50%);
          animation: expand-ring 4s linear infinite 2s;
        }
        @keyframes expand-ring {
          from { width: 200px; height: 200px; opacity: 0.8; }
          to { width: 800px; height: 800px; opacity: 0; }
        }
        .cta-title {
          font-family: var(--font-display);
          font-size: clamp(2.5rem, 6vw, 5rem);
          letter-spacing: 3px;
          line-height: 1;
          margin-bottom: 20px;
          position: relative;
          z-index: 1;
        }
        .cta-sub {
          font-size: 1rem;
          color: var(--text-muted);
          margin-bottom: 48px;
          position: relative;
          z-index: 1;
          font-weight: 300;
        }
        .cta-buttons {
          display: flex;
          gap: 16px;
          justify-content: center;
          position: relative;
          z-index: 1;
        }

        /* ── FOOTER ── */
        .footer {
          background: var(--surface);
          border-top: 1px solid var(--border);
          padding: 48px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 24px;
        }
        .footer-logo {
          font-family: var(--font-display);
          font-size: 1.6rem;
          letter-spacing: 2px;
          color: var(--text);
        }
        .footer-logo span { color: var(--orange); }
        .footer-links {
          display: flex;
          gap: 28px;
          list-style: none;
        }
        .footer-links a {
          color: var(--text-muted);
          text-decoration: none;
          font-size: 0.875rem;
          transition: color 0.2s;
        }
        .footer-links a:hover { color: var(--orange); }
        .footer-copy {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        /* Mobile */
        @media (max-width: 1100px) {
          .hero-float { display: none; }
          .services-grid { grid-template-columns: repeat(2, 1fr); }
          .steps-grid { grid-template-columns: repeat(2, 1fr); }
          .steps-grid::before { display: none; }
          .testimonials-inner { grid-template-columns: 1fr; }
          .stats-section { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .navbar { padding: 0 24px; }
          .nav-links { display: none; }
          .nav-cta .btn-outline { display: none; }
          .hero { padding: 100px 24px 80px; }
          .section { padding: 70px 24px; }
          .services-grid { grid-template-columns: 1fr; }
          .steps-grid { grid-template-columns: 1fr; }
          .stats-section { grid-template-columns: repeat(2, 1fr); }
          .how-section { padding: 70px 24px; }
          .testimonials-section { padding: 70px 24px; }
          .cta-section { padding: 80px 24px; }
          .footer { padding: 32px 24px; }
          .footer-links { display: none; }
          .hamburger { display: flex; }
        }
      `}</style>

      {/* NAVBAR */}
      <nav className={`navbar ${scrollY > 50 ? "scrolled" : ""}`}>
        <a href="/" className="nav-logo">
          <div className="nav-logo-icon">🚛</div>
          TRANS<span>AXIS</span>
        </a>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#how">How It Works</a></li>
          <li><a href="#testimonials">Clients</a></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
        <div className="nav-cta">
          <Link to="/login" className="btn-outline">Sign In</Link>
          <Link to="/login" className="btn-primary">Get Started</Link>
        </div>
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span />
          <span />
          <span />
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero-bg">
          <div className="hero-grid" />
          <div className="hero-glow" />
          <div className="hero-glow2" />
          <div className="road">
            <div className="road-line" />
            {trucks.map((t, i) => (
              <div
                key={i}
                className="truck-lane"
                style={{ top: t.top, animationDelay: t.delay, animationDuration: t.duration }}
              >
                <div className="truck-icon">🚛</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <div className="badge-dot" />
            Transport Management Platform
          </div>
          <h1 className="hero-title">
            MOVE THE<br />
            <span className="accent">WORLD</span><br />
            <span className="outline">SMARTER</span>
          </h1>
          <p className="hero-sub">
            AI-powered fleet intelligence, real-time cargo tracking, and automated logistics
            — engineered for modern transport operations.
          </p>
          <div className="hero-actions">
            <Link to="/login" className="btn-hero">
              Start Free Trial →
            </Link>
            <a href="#how" className="btn-hero-ghost">
              ▶ Watch Demo
            </a>
          </div>
        </div>

        {/* Float Cards */}
        <div className="hero-float">
          <div className="float-card">
            <div className="float-card-header">
              <div className="float-card-dot" style={{ background: "#00D4AA" }} />
              <div className="float-card-title">Active Routes</div>
            </div>
            <div className="float-card-value">247<span>▲ 12%</span></div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: "82%" }} />
            </div>
          </div>
          <div className="float-card" style={{ marginLeft: "30px" }}>
            <div className="float-card-header">
              <div className="float-card-dot" style={{ background: "#FF6B2B" }} />
              <div className="float-card-title">Fuel Saved</div>
            </div>
            <div className="float-card-value">₨ 2.4M<span>This Month</span></div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: "68%" }} />
            </div>
          </div>
          <div className="float-card">
            <div className="float-card-header">
              <div className="float-card-dot" style={{ background: "#4F8EF7" }} />
              <div className="float-card-title">On-Time %</div>
            </div>
            <div className="float-card-value">98.3<span>%</span></div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: "98%" }} />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-section" ref={statsRef}>
        {STATS.map((s, i) => (
          <StatCard key={i} value={s.value} label={s.label} animate={statsVisible} />
        ))}
      </div>

      {/* SERVICES */}
      <section className="section" id="services">
        <div className="section-tag">What We Offer</div>
        <h2 className="section-title">BUILT FOR<br />SCALE & SPEED</h2>
        <p className="section-sub">
          Every tool your fleet operation needs — from dispatch to delivery — unified in one powerful platform.
        </p>
        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <div
              key={i}
              className="service-card"
              style={{ "--card-color": s.color }}
            >
              <span className="service-icon">{s.icon}</span>
              <div className="service-title">{s.title}</div>
              <p className="service-desc">{s.desc}</p>
              <span className="service-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section" id="how">
        <div className="how-inner">
          <div className="section-tag">Process</div>
          <h2 className="section-title">UP & RUNNING<br />IN 4 STEPS</h2>
          <div className="steps-grid">
            {[
              { n: "01", title: "Connect Your Fleet", desc: "Install GPS devices or link existing telematics in under 30 minutes." },
              { n: "02", title: "Import Your Data", desc: "Migrate routes, drivers, and cargo records via CSV or API in one click." },
              { n: "03", title: "Configure & Automate", desc: "Set dispatch rules, compliance thresholds, and alert triggers your way." },
              { n: "04", title: "Monitor & Optimize", desc: "Watch the AI optimize routes and reduce costs from day one." },
            ].map((step, i) => (
              <div key={i} className="step-card">
                <div className="step-num">{step.n}</div>
                <div className="step-title">{step.title}</div>
                <p className="step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section" id="testimonials">
        <div className="testimonials-inner">
          <div>
            <div className="section-tag">Client Stories</div>
            <h2 className="section-title">TRUSTED BY<br />INDUSTRY LEADERS</h2>
            <p className="section-sub">
              Fleet operators across Pakistan and beyond rely on TransAxis to keep their operations running at peak efficiency.
            </p>
            <div className="testimonial-dots">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  className={`t-dot ${activeTestimonial === i ? "active" : ""}`}
                  onClick={() => setActiveTestimonial(i)}
                />
              ))}
            </div>
          </div>
          <div className="testimonial-display">
            <div className="testimonial-card-wrap">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className={`testimonial-card ${activeTestimonial === i ? "active" : ""}`}>
                  <div>
                    <div className="testimonial-quote">"</div>
                    <p className="testimonial-text">{t.text}</p>
                  </div>
                  <div className="testimonial-author">
                    <div className="author-avatar">{t.avatar}</div>
                    <div>
                      <div className="author-name">{t.name}</div>
                      <div className="author-role">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2 className="cta-title">READY TO<br /><span style={{ color: "var(--orange)" }}>ACCELERATE?</span></h2>
        <p className="cta-sub">Join 500+ transport companies already running smarter with TransAxis.</p>
        <div className="cta-buttons">
          <Link to="/login" className="btn-hero">Start Free Trial →</Link>
          <Link to="/contact" className="btn-hero-ghost">Talk to Sales</Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-logo">TRANS<span>AXIS</span></div>
        <ul className="footer-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#how">How It Works</a></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><a href="#">Privacy</a></li>
          <li><a href="#">Terms</a></li>
        </ul>
        <div className="footer-copy">© 2025 TransAxis. All rights reserved.</div>
      </footer>
    </>
  );
}