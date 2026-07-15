"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Project {
  id: number;
  title: string;
  category: "Design" | "Marketing" | "Social Media";
  description: string;
  image: string;
  accent: "teal" | "orange" | "ink" | "sky";
}

const categories = ["All", "Design", "Marketing", "Social Media"] as const;

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 10;

  useEffect(() => {
    async function loadProjects() {
      try {
        const res = await fetch("/api/projects");
        if (res.ok) {
          const data = await res.json();
          setProjects(data);
        }
      } catch (err) {
        console.error("Failed to load projects:", err);
      } finally {
        setLoading(false);
      }
    }
    loadProjects();
  }, []);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, searchQuery]);

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      activeCategory === "All" || project.category === activeCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
  const currentProjects = filteredProjects.slice(
    (currentPage - 1) * projectsPerPage,
    currentPage * projectsPerPage
  );

  return (
    <main className="projects-container">
      <div className="projects-title-row">
        <div>
          <Link href="/" className="back-button">
            ← Back to Home
          </Link>
          <h1 style={{ marginTop: "24px" }}>Showcase Projects</h1>
        </div>
      </div>

      <div className="projects-header">
        <div className="portfolio-filters" style={{ margin: 0 }}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={cat === activeCategory ? "is-active" : ""}
              type="button"
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "80px 0" }}>
          <p className="eyebrow">Loading projects...</p>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 0", border: "1px dashed var(--line)" }}>
          <p className="eyebrow" style={{ color: "var(--orange-deep)" }}>No projects found</p>
          <p style={{ marginTop: "10px", color: "var(--muted)" }}>
            Try adjusting your search query or category filters.
          </p>
        </div>
      ) : (
        <>
          <div className="project-grid" style={{ animation: "projects-in 300ms ease" }}>
            {currentProjects.map((project, index) => (
              <article
                className={`project-card project-card--${project.accent}`}
                key={project.id + "-" + index}
              >
                <div className="project-image">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    unoptimized
                    sizes="(max-width: 760px) 100vw, 50vw"
                  />
                  <span>{String((currentPage - 1) * projectsPerPage + index + 1).padStart(2, "0")}</span>
                </div>
                <div className="project-meta">
                  <div>
                    <p>{project.category}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <p>{project.description}</p>
                </div>
              </article>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination-container">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="pagination-button"
                type="button"
              >
                ←
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`pagination-button ${currentPage === page ? "is-active" : ""}`}
                  type="button"
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="pagination-button"
                type="button"
              >
                →
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
