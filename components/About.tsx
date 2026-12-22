import Image from "next/image";
import { ArrowDownToLine } from "lucide-react";
import { homeCopy } from "@/data/redesign";
import { portfolioData } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="container page-section page-enter">
      <div className="about-layout">
        <div className="about-photo">
          <Image src="/images/photo.jpg" alt="Khalil Etana" fill sizes="(max-width: 760px) 85vw, 32vw" />
        </div>
        <div>
          <h2 className="section-title">About</h2>
          <p className="lead">{homeCopy.about.description}</p>
          <dl className="facts-list">
            {homeCopy.about.highlights.map((fact) => (
              <div className="fact-row" key={fact.title}>
                <dt>{fact.title}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
            <div className="fact-row">
              <dt>University</dt>
              <dd>{portfolioData.education[0]?.institution}</dd>
            </div>
          </dl>
          <div className="about-actions">
            <a href={portfolioData.personal.cv} download className="button button-primary">
              Download CV <ArrowDownToLine size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
