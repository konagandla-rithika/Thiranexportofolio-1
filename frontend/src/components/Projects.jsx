import React, { useState, useEffect } from "react";
import axios from "axios";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/projects")
      .then((response) => {
        setProjects(response.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load projects", err);
        setError(true);
        setLoading(false);
      });
  }, []);

  return (
    <section id="projects" className="projects-section">
      <h2>Projects</h2>

      {loading ? (
        <div className="projects-loading">Loading Projects...</div>
      ) : error ? (
        <div className="projects-error">Failed to load projects</div>
      ) : (
        <div className="projects-container">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.technologies && (
                <p className="project-technologies">{project.technologies}</p>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                View GitHub
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Demo
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Projects;