"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  accent: string;
}

export default function DashboardPage() {
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");

  // Project management states
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  // Form states
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Design");
  const [description, setDescription] = useState("");
  const [accent, setAccent] = useState("teal");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [base64Image, setBase64Image] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Check auth on mount
  useEffect(() => {
    const authState = sessionStorage.getItem("spark_auth");
    if (authState === "true") {
      setIsAuthenticated(true);
      loadProjects();
    }
  }, []);

  async function loadProjects() {
    try {
      const res = await fetch("/api/projects");
      if (res.ok) {
        const data = await res.json();
        // Display only DB projects in dashboard to avoid deleting static placeholders
        setProjects(data.filter((p: Project) => p.id >= 0));
      }
    } catch (err) {
      console.error("Failed to load projects in dashboard:", err);
    } finally {
      setLoadingProjects(false);
    }
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (usernameInput === "admin" && passwordInput === "sparkadmin") {
      sessionStorage.setItem("spark_auth", "true");
      setIsAuthenticated(true);
      setAuthError("");
      loadProjects();
    } else {
      setAuthError("Invalid username or password.");
    }
  }

  function handleLogout() {
    sessionStorage.removeItem("spark_auth");
    setIsAuthenticated(false);
    setUsernameInput("");
    setPasswordInput("");
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);

      const reader = new FileReader();
      reader.onloadend = () => {
        setBase64Image(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }

  async function handleAddProject(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError("");
    setSubmitSuccess("");

    if (!title || !description || !base64Image) {
      setSubmitError("Please fill out all fields and choose an image.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          category,
          description,
          accent,
          image: base64Image,
          password: "sparkadmin",
        }),
      });

      const result = await res.json();

      if (res.ok) {
        setSubmitSuccess("Project uploaded successfully!");
        // Reset form
        setTitle("");
        setCategory("Design");
        setDescription("");
        setAccent("teal");
        setImageFile(null);
        setBase64Image("");
        // Reset file input element visually
        const fileInput = document.getElementById("project-image-input") as HTMLInputElement;
        if (fileInput) fileInput.value = "";
        
        loadProjects();
      } else {
        setSubmitError(result.error || "Failed to upload project.");
      }
    } catch (err) {
      console.error(err);
      setSubmitError("An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteProject(id: number) {
    if (!confirm("Are you sure you want to delete this project?")) return;

    try {
      const res = await fetch(`/api/projects?id=${id}&password=sparkadmin`, {
        method: "DELETE",
      });

      const result = await res.json();
      if (res.ok) {
        setSubmitSuccess("Project deleted successfully!");
        loadProjects();
      } else {
        setSubmitError(result.error || "Failed to delete project.");
      }
    } catch (err) {
      console.error(err);
      setSubmitError("Failed to delete project.");
    }
  }

  // Render Login Card
  if (!isAuthenticated) {
    return (
      <main className="dashboard-container">
        <div className="login-card">
          <h2>Admin Login</h2>
          {authError && <div className="alert-message alert-message--error">{authError}</div>}
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="username">Username / ID</label>
              <input
                id="username"
                type="text"
                className="form-input"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                className="form-input"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="button button--primary" style={{ width: "100%", marginTop: "12px" }}>
              Sign In
            </button>
          </form>
          <div style={{ textAlign: "center", marginTop: "24px" }}>
            <Link href="/" className="text-link" style={{ fontSize: "0.8rem", margin: 0 }}>
              ← Return to Site
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Render Dashboard Workspace
  return (
    <main className="dashboard-container">
      <div className="dashboard-title-row">
        <div>
          <h1 style={{ marginBottom: "8px" }}>Spark Dashboard</h1>
          <p className="eyebrow">Welcome, Md. Jahidul Islam</p>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <Link href="/" className="back-button" style={{ display: "inline-flex", alignItems: "center" }}>
            View Site ↗
          </Link>
          <button onClick={handleLogout} className="btn-delete" style={{ padding: "8px 18px", fontSize: "0.88rem" }}>
            Log Out
          </button>
        </div>
      </div>

      {(submitError || submitSuccess) && (
        <div style={{ marginBottom: "32px" }}>
          {submitError && <div className="alert-message alert-message--error">{submitError}</div>}
          {submitSuccess && <div className="alert-message alert-message--success">{submitSuccess}</div>}
        </div>
      )}

      <div className="dashboard-grid">
        {/* Upload Form */}
        <section className="dashboard-card">
          <h3>Upload Project</h3>
          <form onSubmit={handleAddProject}>
            <div className="form-group">
              <label htmlFor="title">Project Title</label>
              <input
                id="title"
                type="text"
                className="form-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="e.g. Meta Ads Setup"
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Social Media">Social Media</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="accent">Accent Color</label>
              <select
                id="accent"
                className="form-select"
                value={accent}
                onChange={(e) => setAccent(e.target.value)}
              >
                <option value="teal">Teal (Greenish)</option>
                <option value="orange">Orange (Warm Accent)</option>
                <option value="ink">Ink (Dark Editorial)</option>
                <option value="sky">Sky (Blue Accent)</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="description">Project Description</label>
              <textarea
                id="description"
                className="form-textarea"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                placeholder="Briefly describe what this project was and its business impact..."
              />
            </div>

            <div className="form-group">
              <label htmlFor="project-image-input">Project Image (JPEG/PNG)</label>
              <input
                id="project-image-input"
                type="file"
                accept="image/*"
                className="form-input"
                onChange={handleImageChange}
                required
              />
              {base64Image && (
                <div style={{ marginTop: "12px", position: "relative", width: "100%", height: "180px", border: "1px solid var(--line)", borderRadius: "4px", overflow: "hidden" }}>
                  <Image src={base64Image} alt="Preview" fill unoptimized style={{ objectFit: "cover" }} />
                </div>
              )}
            </div>

            <button type="submit" className="button button--primary" style={{ width: "100%", marginTop: "16px" }} disabled={isSubmitting}>
              {isSubmitting ? "Uploading..." : "Upload Project ↗"}
            </button>
          </form>
        </section>

        {/* Existing Projects List */}
        <section className="dashboard-card">
          <h3>Your Projects</h3>
          {loadingProjects ? (
            <p className="eyebrow">Loading your projects...</p>
          ) : projects.length === 0 ? (
            <p style={{ color: "var(--muted)" }}>No projects uploaded yet. Use the form to add one!</p>
          ) : (
            <div className="admin-projects-list">
              {projects.map((project) => (
                <article className="admin-project-item" key={project.id}>
                  <div className="admin-project-info">
                    <div className="admin-project-thumb">
                      <Image src={project.image} alt={project.title} fill unoptimized />
                    </div>
                    <div className="admin-project-details">
                      <h4>{project.title}</h4>
                      <span>{project.category} ({project.accent})</span>
                    </div>
                  </div>
                  <button onClick={() => handleDeleteProject(project.id)} className="btn-delete" type="button">
                    Delete
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
