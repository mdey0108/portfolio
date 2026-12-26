import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DiJava, DiJavascript1, DiReact, DiNodejs } from "react-icons/di";
import {
  SiPython,
  SiTypescript,
  SiSpringboot,
  SiDocker,
  SiFlutter,
  SiPostgresql,
  SiFirebase,
  SiRust,
  SiDjango,
  SiMysql,
} from "react-icons/si";
import { CgCPlusPlus } from "react-icons/cg";
import { FaRobot, FaChrome, FaAws } from "react-icons/fa";
import { BsCodeSlash, BsCpu, BsTools, BsTerminal } from "react-icons/bs";
import { VscServerEnvironment } from "react-icons/vsc";

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: "Core Languages",
    num: "01",
    icon: <BsCodeSlash />,
    glowColor: "#dfb876",
    glowColorRgb: "223, 184, 118",
    items: [
      { name: "Java (17 / 21)", level: 92, color: "#e5c158", colorRgb: "229, 193, 88", icon: <DiJava /> },
      { name: "Python", level: 88, color: "#c59b27", colorRgb: "197, 155, 39", icon: <SiPython /> },
      { name: "JavaScript / TS", level: 88, color: "#dfb876", colorRgb: "223, 184, 118", icon: <DiJavascript1 /> },
      { name: "Dart (Flutter)", level: 85, color: "#f3e5ab", colorRgb: "243, 229, 171", icon: <SiFlutter /> },
      { name: "C++ / Rust", level: 74, color: "#d4af37", colorRgb: "212, 175, 55", icon: <CgCPlusPlus /> },
    ],
  },
  {
    title: "Backend & Data",
    num: "02",
    icon: <VscServerEnvironment />,
    glowColor: "#c59b27",
    glowColorRgb: "197, 155, 39",
    items: [
      { name: "Spring Boot / Batch", level: 90, color: "#d4af37", colorRgb: "212, 175, 55", icon: <SiSpringboot /> },
      { name: "Node.js / Express", level: 82, color: "#dfb876", colorRgb: "223, 184, 118", icon: <DiNodejs /> },
      { name: "PostgreSQL / Supabase", level: 86, color: "#e5c158", colorRgb: "229, 193, 88", icon: <SiPostgresql /> },
      { name: "Oracle / MySQL", level: 88, color: "#f3e5ab", colorRgb: "243, 229, 171", icon: <SiMysql /> },
      { name: "Django / FastAPI / Mongo", level: 78, color: "#c59b27", colorRgb: "197, 155, 39", icon: <SiDjango /> },
    ],
  },
  {
    title: "Frontend, Mobile & Desktop",
    num: "03",
    icon: <BsCpu />,
    glowColor: "#e5c158",
    glowColorRgb: "229, 193, 88",
    items: [
      { name: "React.js / Vite / TS", level: 88, color: "#dfb876", colorRgb: "223, 184, 118", icon: <DiReact /> },
      { name: "Flutter (Android / iOS / Web)", level: 86, color: "#f3e5ab", colorRgb: "243, 229, 171", icon: <SiFlutter /> },
      { name: "Electron & Tauri v2", level: 80, color: "#e5c158", colorRgb: "229, 193, 88", icon: <SiRust /> },
      { name: "Chrome Extensions (MV3)", level: 84, color: "#c59b27", colorRgb: "197, 155, 39", icon: <FaChrome /> },
      { name: "TypeScript / Three.js / GSAP", level: 80, color: "#d4af37", colorRgb: "212, 175, 55", icon: <SiTypescript /> },
    ],
  },
  {
    title: "AI, Automation & Cloud",
    num: "04",
    icon: <BsTools />,
    glowColor: "#f3e5ab",
    glowColorRgb: "243, 229, 171",
    items: [
      { name: "Gemini / Ollama / Bedrock", level: 90, color: "#f3e5ab", colorRgb: "243, 229, 171", icon: <FaRobot /> },
      { name: "Playwright / FFmpeg / Remotion", level: 85, color: "#dfb876", colorRgb: "223, 184, 118", icon: <BsTerminal /> },
      { name: "Firebase / Firestore", level: 86, color: "#e5c158", colorRgb: "229, 193, 88", icon: <SiFirebase /> },
      { name: "AWS (EC2/S3/Lambda)", level: 78, color: "#c59b27", colorRgb: "197, 155, 39", icon: <FaAws /> },
      { name: "Docker & Git / CI-CD", level: 84, color: "#d4af37", colorRgb: "212, 175, 55", icon: <SiDocker /> },
    ],
  },
];

export default function SkillsDashboard() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const bars = containerRef.current.querySelectorAll(".skill-progress-bar");

    const ctx = gsap.context(() => {
      bars.forEach((bar) => {
        const targetWidth = bar.getAttribute("data-level") + "%";
        gsap.to(bar, {
          width: targetWidth,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: bar,
            start: "top 92%",
            toggleActions: "play none none none",
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="skills-dashboard" ref={containerRef}>
      {skillCategories.map((cat, idx) => (
        <div
          key={idx}
          className="skill-category-card"
          style={{
            "--card-glow": cat.glowColor,
            "--card-glow-rgb": cat.glowColorRgb,
          }}
        >
          <div className="skill-category-header">
            <div className="skill-category-title-wrap">
              <span className="skill-category-icon">{cat.icon}</span>
              <h4 className="skill-category-title">{cat.title}</h4>
            </div>
            <span className="skill-category-num">{cat.num}</span>
          </div>

          <div className="skill-items-list">
            {cat.items.map((item, sIdx) => (
              <div
                key={sIdx}
                className="skill-progress-item"
                style={{
                  "--skill-color": item.color,
                  "--skill-color-rgb": item.colorRgb,
                }}
              >
                <div className="skill-info">
                  <div className="skill-name-wrap">
                    <span className="skill-icon-mini">{item.icon}</span>
                    <span className="skill-name">{item.name}</span>
                  </div>
                  <span className="skill-percentage">{item.level}%</span>
                </div>
                <div className="skill-progress-track">
                  <div
                    className="skill-progress-bar"
                    data-level={item.level}
                    style={{ width: "0%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
