import Image from "next/image";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { site } from "@/data/site";

const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function Projects() {
  return (
    <section id="projects" className="container page-section page-enter">
      <h2 className="section-title">Projects</h2>
      <p className="lead">Selected software and engineering projects, with the original project links.</p>
      <div className="project-list">
        {site.projects.map((project) => {
          const isGitHub = project.href.includes("github.com");
          return (
            <article key={project.title} className="project-row">
              <div className="project-image">
                <Image src={project.image} alt={`${project.title} project preview`} fill sizes="(max-width: 560px) 90vw, (max-width: 1100px) 38vw, 300px" />
              </div>
              <div className="project-content">
                <h2 className="item-title">{project.title}</h2>
                <p className="item-description">{project.text}</p>
                <p className="project-tools">Technologies: {project.tags.join(", ")}</p>
                <div className="item-links">
                  <a className="text-link" href={project.href} target="_blank" rel="noreferrer">
                    {isGitHub ? <Github size={16} /> : <ExternalLink size={16} />}
                    {isGitHub ? "View repository" : "Visit project"}
                  </a>
                  <a className="text-link" href={`/products/${slugify(project.title)}`}>
                    Project details <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
