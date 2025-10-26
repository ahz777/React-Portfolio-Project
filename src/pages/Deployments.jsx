import "./Deployments.css";
import { deployments } from "../data/deployments";

const Deployments = () => {
  return (
    <section className="deployments">
      <header className="deployments-header">
        <h2>Live Website Launches</h2>
        <p>
          Explore a curated selection of production deployments, each tailored for unique product goals and audiences.
        </p>
      </header>

      <div className="deployments-grid">
        {deployments.map((site) => (
          <article
            key={site.id}
            className="deployment-card">
            <div className="deployment-card-image-wrapper">
              <img
                src={site.image}
                alt={`${site.title} screenshot`}
              />
            </div>
            <div className="deployment-card-body">
              <h3>{site.title}</h3>
              <p>{site.description}</p>
              <a
                href={site.url}
                target="_blank"
                rel="noreferrer"
                className="deployment-card-link">
                Visit Live Site
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Deployments;
