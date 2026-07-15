"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { projects, type ProjectCategory } from "@/data/site";

const filters: Array<"All" | ProjectCategory> = [
  "All",
  "Design",
  "Marketing",
  "Social Media",
];

export function Portfolio() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const [projectsList, setProjectsList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch("/api/projects");
        if (res.ok) {
          const data = await res.json();
          setProjectsList(data);
        } else {
          setProjectsList(projects);
        }
      } catch (err) {
        console.warn("Failed to fetch dynamic projects, falling back to static projects.", err);
        setProjectsList(projects);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  const visible = active === "All"
    ? projectsList.slice(0, 4)
    : projectsList.filter((item) => item.category === active).slice(0, 4);

  return (
    <section id="portfolio" className="portfolio section-anchor">
      <div className="section-shell">
        <Reveal>
          <div className="section-heading section-heading--portfolio">
            <div>
              <p className="eyebrow">02 / Selected work</p>
              <h2>Designed to make people stop and pay attention.</h2>
            </div>
            <p>Selected graphic design and digital marketing work from 2020–2025.</p>
          </div>
        </Reveal>

        <Reveal className="portfolio-filters" delay={80}>
          {filters.map((filter) => (
            <button
              key={filter}
              className={filter === active ? "is-active" : ""}
              type="button"
              onClick={() => setActive(filter)}
            >
              {filter}
            </button>
          ))}
        </Reveal>

        {loading ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <p className="eyebrow">Loading portfolio...</p>
          </div>
        ) : (
          <div className="project-grid" key={active}>
            {visible.map((project, index) => (
              <article className={`project-card project-card--${project.accent}`} key={project.title + "-" + index}>
                <div className="project-image">
                  <Image src={project.image} alt={project.title} fill unoptimized sizes="(max-width: 760px) 100vw, 50vw" />
                  <span>{String(index + 1).padStart(2, "0")}</span>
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
        )}

        <Reveal className="portfolio-link-button-row" delay={120}>
          <Link href="/projects" className="button button--outline">
            View All Projects <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
