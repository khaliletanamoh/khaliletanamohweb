import { ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Experience() {
  const education = portfolioData.education[0];

  return (
    <section className="container page-section page-enter">
      <h1 className="page-title">Certificates</h1>
      <p className="lead">Credentials link to the original issuer pages for verification.</p>
      <div className="credential-list">
        {portfolioData.certifications.map((certificate) => (
          <article className="credential-row" key={certificate.credentialUrl}>
            <div>
              <h2 className="item-title">{certificate.title}</h2>
              <p className="credential-provider">{certificate.provider}</p>
            </div>
            <a className="text-link" href={certificate.credentialUrl} target="_blank" rel="noopener noreferrer">
              Verify credential <ExternalLink size={16} />
            </a>
          </article>
        ))}
      </div>
      {education && (
        <section className="education-block">
          <h2>Education</h2>
          <p>{education.qualification} · {education.period}</p>
          <p>{education.institution}</p>
        </section>
      )}
    </section>
  );
}
