export function devs() {
  return (
    <section id="projects" className="section-container section">
      <SectionHeading
        label="AI Assisted Develpoment"
         />

      <div className="projects-grid">
        {devs.map((dev) => (
          <article className="project-card reveal" key={dev.number}>
            <div className="project-art">
              <span className="project-icon">{dev.icon}</span>
              <span className="project-number">{dev.number}</span>
              <span className="project-orbit" />
              <span className="project-orbit second" />

              <span className="project-status">
                <i />
                {dev.status}
              </span>
            </div>

            <div className="project-details">
              <span className="eyebrow">{dev.category}</span>
              <h3>{dev.name}</h3>
              <p>{dev.description}</p>

              <div className="tech-list">
                {dev.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-footer">
                <span>PROJECT {dev.number}</span>

                {dev.link || dev.github ? (
                  <div className="project-links">
                    {dev.link && (
                      <a href={dev.link} target="_blank" rel="noreferrer">
                        Live Demo ↗
                      </a>
                    )}
                    {dev.github && (
                      <a href={dev.github} target="_blank" rel="noreferrer">
                        GitHub ↗
                      </a>
                    )}
                  </div>
                ) : (
                  <span>Coming Soon...</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


bg color rgb(147, 212, 250)
