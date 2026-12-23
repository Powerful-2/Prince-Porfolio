import { motion } from "framer-motion";
import { featuredProjects } from "../data/portfolioData";
import { EDITORIAL_EASE, SPRING_TACTILE } from "../utils/motion";
import "./Projects.css";

export default function Projects() {
  return (
    <section
      id="work"
      className="editorial-section container"
      aria-labelledby="work-heading"
    >
      <motion.div
        className="work-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
      >
        <span className="editorial-eyebrow">SELECTED WORK</span>
        <h2 id="work-heading" className="editorial-h2">
          IDEAS → WORKING PRODUCTS.
        </h2>
      </motion.div>

      <div className="case-studies-list">
        {featuredProjects.map((project, index) => (
          <motion.article
            key={project.id}
            className="case-study-card"
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            whileHover={{ y: -6, transition: SPRING_TACTILE }}
            transition={{
              duration: 0.75,
              delay: index * 0.08,
              ease: EDITORIAL_EASE,
            }}
          >
            <div className="case-study-content">
              <div className="case-study-meta">
                <span className="case-index">{project.id} —</span>
                <h3>{project.title}</h3>
              </div>

              <p className="case-subtitle">{project.subtitle}</p>

              <div className="case-ps-grid">
                <p className="case-description">
                  <strong>Problem:</strong> {project.problem}
                </p>
                <p className="case-description">
                  <strong>What I Built:</strong> {project.whatIBuilt}
                </p>
              </div>

              <div className="case-block">
                <span className="case-label">Technologies Used</span>
                <ul className="case-tags">
                  {project.tags?.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>

              <div className="case-block">
                <span className="case-label">Key Features</span>
                <ul className="case-solved-list">
                  {project.keyFeatures?.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="case-actions">
                {project.liveUrl && project.liveUrl !== "#" && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="case-link primary"
                  >
                    LIVE DEMO <span aria-hidden="true">→</span>
                  </a>
                )}
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="case-link"
                >
                  GITHUB <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <div className="case-study-visual">
              <img
                src={project.image}
                alt={`${project.title} interface preview`}
                loading="lazy"
              />
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
