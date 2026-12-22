import {
  ArrowDownToLine,
  ArrowRight,
  Github,
  Linkedin,
  Sparkles,
  Youtube,
  Send,
} from "lucide-react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";

export default function Hero() {
  const { personal } = portfolioData;
  const socialProfiles = [
    { label: "GitHub", href: personal.github, icon: <Github size={19} /> },
    { label: "LinkedIn", href: personal.linkedin, icon: <Linkedin size={19} /> },
    { label: "YouTube", href: personal.youtube, icon: <Youtube size={19} /> },
    { label: "X", icon: <span className="hero-x-mark" aria-hidden="true">X</span> },
    { label: "Telegram", icon: <Send size={19} /> },
  ];

  return (
    <section id="home" className="hero-section">
      <div className="hero-banner-background" aria-hidden="true">
        <Image
          src="/image/hero-banner-image.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-background-image"
        />
      </div>
      <div aria-hidden="true" className="hero-ambient-light" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="hero-eyebrow"><Sparkles size={15} /> Welcome to my portfolio!</p>
          <h1 className="hero-title">
            Hi, I’m <span>Khalil Etana</span>
          </h1>
          <p className="hero-role">
            Full-Stack Web Developer &amp; Industrial Engineering Enthusiast
          </p>
          <p className="hero-tagline">
            Driven by Innovation <span aria-hidden="true">•</span> Engineering Excellence
            <span aria-hidden="true">•</span> Continuous Learning
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Explore My Work <ArrowRight size={17} />
            </a>
            <a href={personal.cv} download className="button hero-cv-button">
              Download CV <ArrowDownToLine size={17} />
            </a>
          </div>
          <nav className="hero-socials" aria-label="Social profiles">
            {socialProfiles.map(({ label, href, icon }) => (
              <div className="hero-social-item" key={label}>
                {href ? (
                  <a className="hero-social-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>
                    {icon}
                  </a>
                ) : (
                  <span className="hero-social-link hero-social-unlinked" role="img" aria-label={`${label} profile link not configured`} title={`${label} profile link not configured`}>
                    {icon}
                  </span>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
