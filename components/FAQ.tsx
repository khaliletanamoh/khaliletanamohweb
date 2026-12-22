import { portfolioData } from "@/data/portfolio";

export default function FAQ() {
  return (
    <section className="container page-section">
      <h2 className="section-title">Questions</h2>
      <div className="faq-list">
        {portfolioData.faqs.map((item) => (
          <details className="faq-item" key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
