
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { site } from "@/data/site";
import CopyButton from "@/components/CopyButton";

type Props = {
  params: Promise<{ slug: string }>;
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export function generateStaticParams() {
  return site.projects.map((project) => ({
    slug: slugify(project.title),
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const project = site.projects.find(
    (item) => slugify(item.title) === slug
  );

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  const pageUrl = `https://khaliletanamoh.com/products/${slug}`;

  return {
    title: project.title,
    description: project.text,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "article",
      title: `${project.title} | Khalil Etana`,
      description: project.text,
      url: pageUrl,
      images: project.image
        ? [project.image]
        : ["/og-image.png"],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  const project = site.projects.find(
    (item) => slugify(item.title) === slug
  );

  if (!project) {
    notFound();
  }

  const isGitHub = project.href.includes("github.com");

  const copyText = [
    project.title,
    project.text,
    `Technologies: ${project.tags.join(", ")}`,
    `Project link: ${project.href}`,
  ].join("\n\n");

  return (
    <main className="container page-section page-enter">
      <Link href="/#projects" className="text-link">
        <ArrowLeft size={17} /> Back to projects
      </Link>
      <article className="detail-section">
        <div className="footer-main">
          <h1 className="page-title">{project.title}</h1>
          <CopyButton text={copyText} />
        </div>
        <p className="lead">{project.text}</p>
        {project.image && (
          <div className="detail-image">
            <Image
              src={project.image}
              alt={`${project.title} project preview`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 900px"
            />
          </div>
        )}
        <section className="detail-section">
          <h2>Technologies</h2>
          <p className="detail-copy">{project.tags.join(", ")}</p>
        </section>
        <section className="detail-section">
          <h2>Project link</h2>
          <a href={project.href} target="_blank" rel="noopener noreferrer" className="button button-primary">
            {isGitHub ? <Github size={18} /> : <ExternalLink size={18} />}
            {isGitHub ? "View repository" : "Visit project"}
            <ArrowUpRight size={17} />
          </a>
        </section>
      </article>
    </main>
  );
}
