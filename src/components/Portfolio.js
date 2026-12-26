import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NavBar from "./Navbar";
import Footer from "./Footer";
import ProgressBar from "./ProgressBar";
import BackToTop from "./BackToTop";
import Type from "./Home/Type";
import Touch from "./Projects/Touch";
import pdf from "../Assets/Mahesh_Resume.pdf";
import { ImPointRight } from "react-icons/im";
import {
  AiFillGithub, AiOutlineTwitter, AiFillInstagram, AiOutlineDownload,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

import ProjectsCarousel3D from "./3d/ProjectsCarousel3D";
import SkillsDashboard from "./SkillsDashboard";
import {
  WORK_PILLARS,
  WORK_EXPERIENCE,
  EDUCATION_TIMELINE,
  PROJECTS,
} from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const getVideoPath = () => {
  if (window.location.pathname.startsWith("/portfolio")) {
    return "/portfolio/static/media/background_animation.mp4";
  }
  return "/static/media/background_animation.mp4";
};

/* ─── Dev wisdom pool ─── */
const devWisdom = [
  '"It works on my machine" — a timeless classic 🖥️',
  '"I\'ll fix it tomorrow" — said every dev, every day 📅',
  '"It\'s not a bug, it\'s a feature" — patent pending 🐛✨',
  "Debugging: being the detective in a crime where you're also the murderer 🕵️",
  "99 bugs in the code... patch one... 127 bugs in the code 🎶",
  '"Just one more commit" *pushes at 2 AM* 🌙',
  "git push --force (just this once) 😅",
  "SELECT sanity FROM dev WHERE remaining > 0; — 0 rows returned 🗄️",
];

/* ── CountUp stat item ── */
function StatItem({ num, label }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const isInf = num === "∞";
    if (isInf) return;
    const match = String(num).match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;
    const raw = parseFloat(match[1]);
    const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;
    const suffix = match[2] || "";
    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: raw,
        duration: 2,
        ease: "power1.out",
        scrollTrigger: { trigger: ref.current, start: "top 88%", toggleActions: "play none none none" },
        onUpdate() {
          if (ref.current) {
            const valStr = decimals > 0 ? obj.val.toFixed(decimals) : Math.round(obj.val);
            ref.current.textContent = valStr + suffix;
          }
        },
      });
    });
    return () => ctx.revert();
  }, [num]);
  return (
    <div className="stat-item">
      <div className="stat-number" ref={num === "∞" ? null : ref}>{num}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

/* ── Hero name ── */
function HeroName() {
  return (
    <h1 className="hero-name gsap-hero-el">
      I'M <strong className="main-name">MAHESH KUMAR DEY</strong>
    </h1>
  );
}

/* ── Section heading reveal ── */
function SectionTitle({ children, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: 30, skewY: 2 },
        {
          opacity: 1, y: 0, skewY: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 88%", toggleActions: "play none none none" },
        }
      );
    });
    return () => ctx.revert();
  }, []);
  return <h2 ref={ref} className={`section-title ${className}`}>{children}</h2>;
}

/* ── Timeline card with 3D slide-in ── */
function TimelineCard({ date, title, org, summary, kpis, bullets, tags, delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, x: -40, rotationY: -12, transformPerspective: 800 },
        {
          opacity: 1, x: 0, rotationY: 0, duration: 0.8, ease: "power3.out", delay,
          scrollTrigger: { trigger: ref.current, start: "top 88%", toggleActions: "play none none none" },
        }
      );
    });
    return () => ctx.revert();
  }, [delay]);
  return (
    <div className="timeline-item" ref={ref}>
      <div className="timeline-card timeline-card-3d">
        <div className="timeline-date">{date}</div>
        <div className="timeline-title">{title}</div>
        <div className="timeline-org">{org}</div>

        {summary && <p className="timeline-summary">{summary}</p>}

        {kpis && kpis.length > 0 && (
          <div className="work-kpi-strip">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="work-kpi-pill">
                <span className="work-kpi-val">{kpi.value}</span>
                <span className="work-kpi-lbl">{kpi.label}</span>
              </div>
            ))}
          </div>
        )}

        <ul className="timeline-desc">
          {bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
        {tags && (
          <div className="timeline-tags">
            {tags.map((t) => <span key={t} className="project-tag">{t}</span>)}
          </div>
        )}
      </div>
    </div>
  );
}

/* ══ MAIN PORTFOLIO COMPONENT ══ */
function Portfolio() {
  const [wisdomIdx, setWisdomIdx] = useState(0);
  const [showWisdom, setShowWisdom] = useState(false);

  const heroRowRef = useRef(null);
  const aboutCardRef = useRef(null);

  const nextWisdom = () => {
    setWisdomIdx((i) => (i + 1) % devWisdom.length);
    setShowWisdom(true);
  };

  /* ── Hero entrance (text + artwork) ── */
  useEffect(() => {
    if (!heroRowRef.current) return;
    const els = heroRowRef.current.querySelectorAll(".gsap-hero-el");
    gsap.fromTo(
      els,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.1, delay: 0.1 }
    );
  }, []);

  /* ── About card reveal ── */
  useEffect(() => {
    if (!aboutCardRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        aboutCardRef.current,
        { opacity: 0, x: -50, rotationY: -12, transformPerspective: 900 },
        {
          opacity: 1, x: 0, rotationY: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: aboutCardRef.current, start: "top 85%", toggleActions: "play none none none" },
        }
      );
      const paras = aboutCardRef.current.querySelectorAll("p, .about-list li, .hindi-quote");
      gsap.fromTo(
        paras,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.08, delay: 0.3,
          scrollTrigger: { trigger: aboutCardRef.current, start: "top 85%", toggleActions: "play none none none" },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="portfolio-wrap">
      {/* ── Background Video Animation ── */}
      <div className="video-background-container">
        <video
          className="video-background"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={getVideoPath()} type="video/mp4" />
        </video>
        <div className="video-overlay" />
      </div>

      <ProgressBar />
      <NavBar />

      {/* ══════════════════════════════
          HERO
      ══════════════════════════════ */}
      <section id="home" className="hero-section">
        <Container style={{ position: "relative", zIndex: 2 }}>
          <Row className="hero-row align-items-center" ref={heroRowRef}>
            <Col md={12} className="hero-text">
              <span className="hero-tag gsap-hero-el">
                software_engineer --org="Cognizant" --builds="AI + Java + Flutter"
              </span>

              <h2 className="hero-greeting gsap-hero-el">
                Hi There!{" "}
                <span className="wave" role="img" aria-label="wave">👋🏻</span>
              </h2>

              <HeroName />

              <div className="hero-type gsap-hero-el"><Type /></div>

              <ul className="hero-socials gsap-hero-el">
                {[
                  { href: "https://github.com/mdey0108/",           Icon: AiFillGithub,    title: "GitHub" },
                  { href: "https://x.com/trdevloafer",             Icon: AiOutlineTwitter, title: "Twitter" },
                  { href: "https://www.linkedin.com/in/mdey0108/", Icon: FaLinkedinIn,    title: "LinkedIn" },
                  { href: "https://www.instagram.com/dev._by._default/", Icon: AiFillInstagram, title: "Instagram" },
                ].map(({ href, Icon, title }) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noreferrer"
                       className="social-icon-link" title={title}><Icon /></a>
                  </li>
                ))}
              </ul>

              <div className="hero-actions gsap-hero-el">
                <a href={pdf} target="_blank" rel="noreferrer" className="btn-primary-custom">
                  <AiOutlineDownload /> Download Resume
                </a>
                <a href="#work" className="btn-outline-custom">./explore_work.sh 🚀</a>
              </div>

              <div className="hero-stats gsap-hero-el">
                {[
                  { num: "5+", label: "Years Exp." },
                  { num: `${PROJECTS.length}+`, label: "Shipped Builds" },
                  { num: "99.9%", label: "Prod Uptime" },
                  { num: "∞", label: "Bugs Fixed" },
                ].map(({ num, label }) => (
                  <StatItem key={label} num={num} label={label} />
                ))}
              </div>
            </Col>
          </Row>
        </Container>
        <div className="scroll-indicator">
          <span>scroll</span><div className="scroll-dot" />
        </div>
      </section>

      {/* ══════════════════════════════
          ABOUT
      ══════════════════════════════ */}
      <section id="about" className="about-section" style={{ position: "relative" }}>
        <Container style={{ position: "relative", zIndex: 2 }}>
          <SectionTitle>Know Who <span className="green">I'M</span></SectionTitle>
          <Row className="justify-content-center g-4">
            <Col md={10} className="mx-auto">
              <div className="about-card about-card-3d" ref={aboutCardRef}>
                <p>Hi! I'm <span className="green">Mahesh Kumar Dey</span>, from{" "}
                  <span className="green">Balrampur / Bhilai, Chhattisgarh</span> — a place so peaceful I had to move to
                  Kolkata just to raise my stress levels and appreciate filter coffee. 🗺️</p>
                <p>
                  By day, I'm a Software Engineer at{" "}
                  <span className="green">Cognizant, NewTown, Kolkata</span> — building enterprise Java & Spring Boot banking APIs,
                  automating SOPs & batch pipelines, and guarding production uptime at 99.9%. By night, I'm an obsessive
                  builder shipping <span className="green">AI agents, LLM proxies, native C++ editor plugins, Flutter apps, Chrome extensions, and 60 FPS automated tech videos</span>.</p>
                <p>Armed with a B.Tech in CSE from{" "}
                  <span className="green">CSIT Durg</span> — the degree that convinced my parents I wasn't
                  just "playing on the computer" all along (even though I literally built games & VR projects there too). 🎓</p>
                <p style={{ marginTop: "1rem", color: "var(--text-dim)" }}>
                  When I'm not shipping production APIs or wrestling Jira tickets:
                </p>
                <ul className="about-list">
                  <li><ImPointRight /> Building Practical AI & Dev Tools <span className="purple-dim">(LLM gateways, C++ Notepad++ plugins, log analyzers, Chrome MV3 extensions)</span></li>
                  <li><ImPointRight /> Shipping Cross-Platform Apps <span className="purple-dim">(Flutter multi-tenant SaaS, offline puzzle games, zero-cost rural apps)</span></li>
                  <li><ImPointRight /> Creating Tech Content & Memes <span className="purple-dim">(running autonomous 60 FPS Hindi/Hinglish tech pipelines @imatechboy & @dev._by._default)</span></li>
                </ul>

                <button className="wisdom-btn" onClick={nextWisdom}>
                  {showWisdom ? "Another Dev Wisdom" : "Get Dev Wisdom"}
                </button>
                {showWisdom && <p className="wisdom-text">{devWisdom[wisdomIdx]}</p>}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ══════════════════════════════
          MY WORK & JOURNEY
      ══════════════════════════════ */}
      <section id="work" className="journey-section" style={{ position: "relative", overflow: "hidden" }}>
        <Container style={{ position: "relative", zIndex: 2 }}>
          <SectionTitle>
            My <span className="green">Work</span> & Journey
            <span className="section-hint"> — enterprise impact, engineering pillars & corporate saga</span>
          </SectionTitle>

          {/* 4 Explained Work Pillars */}
          <div className="work-pillars-intro">
            <p className="work-section-lead">
              From banking-grade Java microservices and SOP automation at Cognizant to decentralized AI swarms, native C++ plugins, and production Flutter apps — here is a clear breakdown of what I engineer and deliver.
            </p>
          </div>

          <div className="work-pillars-grid">
            {WORK_PILLARS.map((pillar) => (
              <div key={pillar.num} className="work-pillar-card">
                <div className="work-pillar-head">
                  <span className="work-pillar-num">{pillar.num}</span>
                  <h3 className="work-pillar-title">{pillar.title}</h3>
                </div>
                <p className="work-pillar-summary">{pillar.summary}</p>
                <ul className="work-pillar-bullets">
                  {pillar.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
                <div className="timeline-tags">
                  {pillar.tags.map((t) => (
                    <span key={t} className="project-tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <Row className="g-4 mt-2">
            {/* Experience */}
            <Col md={6}>
              <h3 className="journey-col-title">💼 Work Experience (5+ Years)</h3>
              <div className="timeline">
                {WORK_EXPERIENCE.map((exp, idx) => (
                  <TimelineCard key={exp.title + exp.org} delay={idx * 0.15} {...exp} />
                ))}
              </div>
            </Col>

            {/* Education & Wins */}
            <Col md={6}>
              <h3 className="journey-col-title">🎓 Education, Awards & Community</h3>
              <div className="timeline">
                {EDUCATION_TIMELINE.map((edu, idx) => (
                  <TimelineCard key={edu.title} delay={0.05 + idx * 0.15} {...edu} />
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ══════════════════════════════
          SKILLS
      ══════════════════════════════ */}
      <section id="skills" className="skills-section" style={{ position: "relative" }}>
        <Container style={{ position: "relative", zIndex: 2 }}>
          <SectionTitle>
            Professional <span className="green">Skillset</span>
            <span className="section-hint"> — enterprise backend, AI tooling, mobile & desktop</span>
          </SectionTitle>
          <SkillsDashboard />
        </Container>
      </section>

      {/* ══════════════════════════════
          PROJECTS & BUILDS
      ══════════════════════════════ */}
      <section id="projects" className="projects-section">
        <Container>
          <SectionTitle>
            Shipped <span className="green">Projects</span> & Builds
            <span className="section-hint"> — genuine GitHub repos, live apps & AI systems (click "Explain Work" for architecture)</span>
          </SectionTitle>
          <ProjectsCarousel3D />
        </Container>
      </section>

      {/* ══════════════════════════════
          CONTACT
      ══════════════════════════════ */}
      <section id="contact" className="contact-section" style={{ position: "relative" }}>
        <Container style={{ position: "relative", zIndex: 2 }}>
          <SectionTitle>Let's <span className="green">Connect</span></SectionTitle>
          <p className="contact-subtitle">
            Slide into my inbox — I reply faster than my PRs get reviewed 😅
          </p>
          <Touch />
        </Container>
      </section>

      <Footer />
      <BackToTop />
    </div>
  );
}

export default Portfolio;
