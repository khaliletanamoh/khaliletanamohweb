"use client";

import Image from "next/image";
import { useMemo, useState, type CSSProperties } from "react";
import { ArrowUpRight, Code2, Cog, Lightbulb } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { site } from "@/data/site";
import { homeCopy } from "@/data/redesign";
import { technologyStack, type Technology } from "@/data/technology-stack";

const categories = [
  "Programming Languages",
  "Frontend Development",
  "Databases",
  "Development Tools",
  "Version Control & Collaboration",
];

function needsLightLogoSurface(color: string) {
  const hex = color.slice(1);

  if (!/^[\da-f]{6}$/i.test(hex)) return false;
  if (hex.toUpperCase() === "FFFFFF") return true;

  const red = Number.parseInt(hex.slice(0, 2), 16);
  const green = Number.parseInt(hex.slice(2, 4), 16);
  const blue = Number.parseInt(hex.slice(4, 6), 16);

  return red * 299 + green * 587 + blue * 114 < 110_000;
}

function TechnologyLogo({ technology }: { technology: Technology }) {
  if (technology.icon) {
    return (
      <Image
        src={`/technology-icons/${technology.icon}.svg`}
        alt={`${technology.name} logo`}
        width={42}
        height={42}
        loading="lazy"
        decoding="async"
        className="technology-logo"
      />
    );
  }

  return (
    <svg
      className="technology-logo technology-logo-mark"
      viewBox="0 0 64 64"
      aria-hidden="true"
    >
      <text
        x="50%"
        y="52%"
        dominantBaseline="central"
        textAnchor="middle"
        fill="currentColor"
        fontSize={
          technology.mark && technology.mark.length > 5
            ? 10
            : technology.mark && technology.mark.length > 3
              ? 15
              : 25
        }
        fontWeight="700"
        letterSpacing="-1"
      >
        {technology.mark}
      </text>
    </svg>
  );
}

export default function Skills() {
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const facts = [
    {
      number: String(site.projects.length),
      label: "Real projects",
      icon: Lightbulb,
    },
    {
      number: String(portfolioData.certifications.length),
      label: "Listed credentials",
      icon: Code2,
    },
    {
      number: String(portfolioData.education.length),
      label: "Degree in progress",
      icon: Cog,
    },
  ];

  const visibleTechnologies = useMemo(
    () =>
      technologyStack.filter(
        (technology) =>
          !categoryFilter || technology.category === categoryFilter
      ),
    [categoryFilter]
  );

  const currentlyUsing = technologyStack.filter(
    (technology) => technology.status === "using"
  );

  return (
    <section
      id="skills"
      className="section-shell tech-stack-section scroll-mt-[var(--header-height)]"
    >
      <div className="container">
        <div className="section-heading-row">
          <div>
            <span className="section-badge">{homeCopy.skills.badge}</span>

            <h2 className="section-title mt-4">
              Full-Stack{" "}
              <span className="text-yellow-400">Technology Stack</span>
            </h2>

            <p className="section-description mt-3">
              Tools and technologies connected to my programming, web
              development, AI interests, and engineering studies.
            </p>
          </div>

          <a
            href="#projects"
            className="btn btn-outline hidden shrink-0 sm:inline-flex"
          >
            View Projects <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Currently Using Showcase */}
        <div
          className="technology-showcase"
          role="region"
          aria-label="Currently used technology showcase"
        >
          <div className="technology-showcase-heading">
            <span className="showcase-indicator" aria-hidden="true" />
            Currently using
          </div>

          <div className="technology-marquee">
            <div className="technology-marquee-track">
              {[...currentlyUsing, ...currentlyUsing].map(
                (technology, index) => (
                  <div
                    className="technology-marquee-item"
                    key={`${technology.name}-${index}`}
                    aria-hidden={index >= currentlyUsing.length}
                  >
                    <span
                      className={`technology-marquee-icon${
                        needsLightLogoSurface(technology.color)
                          ? " technology-marquee-icon-light"
                          : ""
                      }`}
                    >
                      <TechnologyLogo technology={technology} />
                    </span>

                    <span>{technology.name}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        <p className="technology-disclaimer">
          &ldquo;Currently using&rdquo; reflects technologies already listed in my
          portfolio. The remaining items are areas I&apos;m learning or exploring.
        </p>

        {/* Five Technology Category Buttons */}
        <div
          className="technology-filter-block"
          aria-label="Technology categories"
        >
          <div
            className="technology-category-filters"
            role="group"
            aria-label="Filter technologies by category"
          >
            {categories.map((category) => (
              <button
                type="button"
                className="technology-category-button"
                key={category}
                aria-pressed={categoryFilter === category}
                onClick={() => setCategoryFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Technology Result Count */}
        <p className="technology-result-count" aria-live="polite">
          Showing {visibleTechnologies.length}{" "}
          {visibleTechnologies.length === 1 ? "technology" : "technologies"}
          {categoryFilter ? ` in ${categoryFilter}` : ""}
        </p>

        {/* Technology Cards */}
        <div className="technology-grid">
          {visibleTechnologies.map((technology) => (
            <article
              className="technology-card"
              key={technology.name}
              title={technology.description}
              style={
                {
                  "--tech-brand-color": technology.color,
                } as CSSProperties
              }
            >
              <div
                className={`technology-logo-wrap${
                  needsLightLogoSurface(technology.color)
                    ? " technology-logo-light"
                    : ""
                }`}
              >
                <TechnologyLogo technology={technology} />
              </div>

              <div className="technology-card-copy">
                <div className="technology-name-row">
                  <h3>{technology.name}</h3>

                  <span
                    className={`technology-status technology-status-${technology.status}`}
                  >
                    {technology.status === "using" ? "Using" : "Learning"}
                  </span>
                </div>

                <p>{technology.description}</p>

                <span className="technology-tooltip" aria-hidden="true">
                  {technology.description}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Portfolio Statistics */}
        <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-2xl border border-blue-500/25 bg-[var(--surface)] min-[480px]:grid-cols-3">
          {facts.map(({ number, label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-3 border-b border-[var(--border)] p-4 last:border-b-0 min-[480px]:justify-center min-[480px]:border-b-0 min-[480px]:border-r min-[480px]:last:border-r-0 sm:p-5"
            >
              <Icon size={19} className="shrink-0 text-blue-400" />

              <div>
                <p className="text-lg font-bold leading-tight">{number}</p>
                <p className="mt-1 text-[11px] text-[var(--muted)] sm:text-xs">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-3 text-xs leading-5 text-[var(--muted)]">
          Counts reflect items currently listed in this portfolio; no
          follower total or learning duration is available in the source data.
        </p>
      </div>
    </section>
  );
}
