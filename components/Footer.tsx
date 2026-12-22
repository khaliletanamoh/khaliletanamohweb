import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { homeCopy } from "@/data/redesign";

export default function Footer() {
  const { personal } = portfolioData;
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <Link href="/" className="wordmark">Khalil Etana</Link>
          <p className="muted">{homeCopy.footer.line}</p>
          <div className="social-links">
            <a className="social-link" href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
            <a className="social-link" href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a className="social-link" href={`mailto:${personal.email}`} aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>
        <nav aria-label="Footer navigation" className="footer-nav">
          {homeCopy.navigation.map((link) => <a key={link.href} href={link.href} className="footer-link">{link.label}</a>)}
        </nav>
        <div className="footer-bottom">
          <p>Copyright {new Date().getFullYear()} Khalil Etana.</p>
          <Link href="/" className="text-link">Back to home <ArrowUp size={14} /></Link>
        </div>
      </div>
    </footer>
  );
}
