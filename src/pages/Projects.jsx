import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRepositories } from "../features/projectsSlice";
import "./Projects.css";

const Projects = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.projects);

  useEffect(() => {
    if (!items.length) {
      dispatch(fetchRepositories());
    }
  }, [dispatch, items.length]);

  return (
    <section className="projects">
      <header className="projects-header">
        <h2>Featured GitHub Projects</h2>
        <p>
          A selection of repositories highlighting problem-solving, clean architecture, and thoughtful developer
          experience. Data is pulled live from GitHub.
        </p>
      </header>

      {loading && <p className="projects-status">Loading repositories...</p>}
      {error && <p className="projects-status projects-status--error">{error}</p>}

      <div className="projects-grid">
        {items.map((project) => (
          <article
            key={project.id}
            className="project-card">
            <div className="project-card-header">
              <h3>{project.name}</h3>
              {typeof project.stars === "number" && <span className="project-card-stars">★ {project.stars}</span>}
            </div>
            <p className="project-card-description">{project.description || "No description provided."}</p>
            <a
              href={project.url}
              className="project-card-link"
              target="_blank"
              rel="noreferrer">
              View on GitHub
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
