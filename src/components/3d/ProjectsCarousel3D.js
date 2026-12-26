import React, { useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import Tilt from "react-parallax-tilt";
import { AiFillGithub } from "react-icons/ai";
import { BsBoxArrowUpRight, BsLayers, BsX, BsCheckCircle, BsLightningCharge } from "react-icons/bs";
import { PROJECT_CATEGORIES, PROJECTS } from "../../data/portfolioData";

export default function ProjectsCarousel3D() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const categoryCounts = useMemo(() => {
    const counts = { All: PROJECTS.length };
    PROJECTS.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <div className="projects-showcase-wrap">
      {/* Category Filters */}
      <div className="project-filters" role="tablist" aria-label="Filter projects by domain">
        {PROJECT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat}
            className={`filter-pill ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            <span>{cat}</span>
            <span className="filter-count">{categoryCounts[cat] || 0}</span>
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="projects-grid-container">
        {filteredProjects.map((project) => (
          <Tilt
            key={project.id}
            perspective={1200}
            tiltMaxAngleX={4}
            tiltMaxAngleY={4}
            glareEnable={false}
            scale={1.01}
            className="project-tilt-wrapper"
          >
            <article
              className="project-grid-card"
              style={{ "--project-glow": project.glowColor }}
            >
              <div className="project-content">
                <div className="project-card-top">
                  <span className="project-cat-label">{project.category}</span>
                  <span className="project-source-badge">{project.badge}</span>
                </div>

                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-subtitle">{project.subtitle}</p>
                <p className="project-card-desc">{project.summary}</p>

                <div className="project-impact-line">
                  <BsLightningCharge className="impact-icon" />
                  <span>{project.impact}</span>
                </div>

                <div className="project-card-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-card-actions">
                  <button
                    type="button"
                    className="project-action-btn detail-btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    <BsLayers /> Explain Work
                  </button>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-action-btn github-btn"
                    >
                      <AiFillGithub /> GitHub
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-action-btn demo-btn"
                    >
                      <BsBoxArrowUpRight /> Live
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Tilt>
        ))}
      </div>

      {/* Deep-Dive Work Explanation Modal via Portal */}
      {selectedProject &&
        createPortal(
          <div
            className="project-modal-backdrop"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <div
              className="project-modal"
              style={{ "--project-glow": selectedProject.glowColor }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="project-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <BsX />
              </button>

              <div className="project-card-top modal-top-badges">
                <span className="project-cat-label">{selectedProject.category}</span>
                <span className="project-source-badge">{selectedProject.badge}</span>
              </div>

              <h3 id="modal-project-title" className="modal-project-title">
                {selectedProject.title}
              </h3>
              <p className="modal-project-subtitle">{selectedProject.subtitle}</p>
              <p className="modal-project-summary">{selectedProject.summary}</p>

              <div className="modal-block">
                <h4 className="modal-section-title">Why I Built It (Problem Solved)</h4>
                <p className="modal-text">{selectedProject.problem}</p>
              </div>

              <div className="modal-block">
                <h4 className="modal-section-title">How It Works (Architecture & Work Done)</h4>
                <ul className="modal-bullets">
                  {selectedProject.architecture.map((point, idx) => (
                    <li key={idx}>
                      <BsCheckCircle className="modal-bullet-icon" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-block modal-outcome-box">
                <h4 className="modal-section-title">Delivered Outcome</h4>
                <p className="modal-text">{selectedProject.impact}</p>
              </div>

              <div className="project-card-tags modal-tags">
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className="project-tag-pill">
                    {tag}
                  </span>
                ))}
              </div>

              {(selectedProject.githubUrl || selectedProject.liveUrl) && (
                <div className="project-card-actions modal-actions">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-action-btn github-btn"
                    >
                      <AiFillGithub /> View Repository on GitHub
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-action-btn demo-btn"
                    >
                      <BsBoxArrowUpRight /> Open Live Deployment
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
