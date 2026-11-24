import PageSection from "../../shared/ui/PageSection";
import { getProjectBySlug } from "../projects/projectService";
import type { PageId } from "../../types/navigation";

type HomeSectionProps = {
  active: boolean;
  onNavigate: (id: PageId) => void;
};

const LANDING_PROJECT_SLUG = "redescubrir-la-memoria";

const HomeSection = ({ active, onNavigate }: HomeSectionProps) => {
  const project = getProjectBySlug(LANDING_PROJECT_SLUG);

  if (!project) {
    return (
      <PageSection id="home" active={active}>
        <div className="empty">No encontramos el contenido de la página.</div>
      </PageSection>
    );
  }

  return (
    <PageSection id="home" active={active}>
      <section className="hero project-hero">
        <div>
          <div className="kicker">{project.category}</div>
          <h1>{project.title}</h1>
          <p className="project-landing-subtitle">{project.subtitle}</p>
          <p className="hero-copy">{project.shortDescription}</p>
          <div className="actions">
            <button className="btn" onClick={() => onNavigate("catalog")}>
              Explorar el catálogo ↗
            </button>
            <button
              className="btn secondary"
              onClick={() => onNavigate("about")}
            >
              Conocer el laboratorio
            </button>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-label">ARCHIVO / TRABAJOS DE GRADO</div>
          <div className="reel">
            <div className="reel-hole"></div>
          </div>
          <div className="hero-note">ESCUELA DE CINE Y TELEVISIÓN · BOGOTÁ</div>
          <div className="art-bottom">
            <div>
              <strong>La memoria también tiene soporte.</strong>Un patrimonio
              que se conserva, consulta y transforma.
            </div>
            <span>UNAL / 2026</span>
          </div>
        </div>
      </section>

      <section
        className="project-landing-intro"
        aria-labelledby="landing-intro-title"
      >
        <div className="section-head">
          <div>
            <div className="kicker">El proyecto</div>
            <h2 id="landing-intro-title">Sobre Redescubrir la memoria</h2>
          </div>
        </div>
        <div className="project-landing-intro-copy">
          {project.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      {project.scope && project.scope.length > 0 && (
        <section
          className="project-landing-scope"
          aria-labelledby="landing-scope-title"
        >
          <div className="section-head">
            <div>
              <div className="kicker">Qué hacemos</div>
              <h2 id="landing-scope-title">Alcance</h2>
            </div>
          </div>
          <div className="work-lines-grid">
            {project.scope.map((item, index) => (
              <article className="work-line" key={item}>
                <div className="index">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {project.acknowledgment && project.acknowledgment.length > 0 && (
        <section className="project-ack" aria-labelledby="project-ack-title">
          <div className="project-ack-copy">
            <div className="kicker">Financiación y agradecimientos</div>
            <h2 id="project-ack-title">Con el apoyo de</h2>
            {project.acknowledgment.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {project.logo && (
            <div className="project-ack-logo-wrap">
              <img
                className="project-ack-logo"
                src={project.logo.src}
                alt={project.logo.alt}
              />
            </div>
          )}
        </section>
      )}
    </PageSection>
  );
};

export default HomeSection;
