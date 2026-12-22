"use client";

import { FormEvent, useState } from "react";
import { Github, Linkedin, LoaderCircle, Mail, Send } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { homeCopy } from "@/data/redesign";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(null);
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your message. Please try again.");
      setStatus({ type: "success", message: "Your message has been sent by email. Thank you!" });
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
    } catch (error) {
      setStatus({ type: "error", message: error instanceof Error ? error.message : "Something went wrong. Please try again." });
    } finally { setIsSubmitting(false); }
  };
  const { personal } = portfolioData;
  const statusDescription = status?.type === "error" ? " form-status" : "";

  return (
    <section className="container page-section page-enter">
      <div className="contact-layout">
        <div>
          <h1 className="page-title">Contact</h1>
          <p className="lead">{homeCopy.contact.description}</p>
          <div className="social-links contact-details">
            <a className="social-link" href={`mailto:${personal.email}`} aria-label="Email">
              <Mail size={19} />
            </a>
            <a className="social-link" href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={19} />
            </a>
            <a className="social-link" href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={19} />
            </a>
          </div>
          <a className="text-link" href={`mailto:${personal.email}`}>{personal.email}</a>
        </div>
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" required maxLength={100} value={form.name} onChange={handleChange} autoComplete="name" aria-describedby={`name-help${statusDescription}`} />
            <span className="field-help" id="name-help">Enter your name.</span>
          </div>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required maxLength={254} value={form.email} onChange={handleChange} autoComplete="email" aria-describedby={`email-help${statusDescription}`} />
            <span className="field-help" id="email-help">I’ll use this address to reply.</span>
          </div>
          <div className="form-field">
            <label htmlFor="subject">Subject</label>
            <input id="subject" name="subject" type="text" required maxLength={150} value={form.subject} onChange={handleChange} aria-describedby={`subject-help${statusDescription}`} />
            <span className="field-help" id="subject-help">Add a brief subject for your message.</span>
          </div>
          <div className="form-field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" required maxLength={5000} rows={5} value={form.message} onChange={handleChange} aria-describedby={`message-help${statusDescription}`} />
            <span className="field-help" id="message-help">Include any details that will help me respond.</span>
          </div>
          <div className="visually-hidden" aria-hidden="true">
            <label htmlFor="website">Leave this field empty</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
          </div>
          {status && <p id="form-status" role={status.type === "error" ? "alert" : "status"} aria-live="polite" className="form-status" data-type={status.type}>{status.message}</p>}
          <button type="submit" disabled={isSubmitting} className="button button-primary">
            {isSubmitting ? <><LoaderCircle className="animate-spin" size={18} />Sending…</> : <>Send message <Send size={17} /></>}
          </button>
        </form>
      </div>
    </section>
  );
}
