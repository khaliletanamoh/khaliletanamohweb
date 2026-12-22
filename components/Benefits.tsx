
import { portfolioData } from "@/data/portfolio";

export default function Benefits() {
  return (
    <section className="container page-section">
      <h2 className="section-title">How I approach my work</h2>
      <ul className="benefit-list">
        {portfolioData.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
      </ul>
    </section>
  );
}
