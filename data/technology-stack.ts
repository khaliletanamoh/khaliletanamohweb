"use client";

import { useState } from "react";

const categories = [
  "Programming Languages",
  "Frontend Development",
  "Databases",
  "Development Tools",
  "Version Control & Collaboration",
];

export default function TechnologyStack() {
  const [activeCategory, setActiveCategory] = useState(
    "Programming Languages"
  );

  const filteredTechnologies = technologyStack.filter(
    (technology) => technology.category === activeCategory
  );

  return (
    <section className="w-full">
      {/* Category Buttons */}
      <div className="mb-8 flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`rounded-xl border px-5 py-3 text-sm font-semibold
              transition-all duration-300
              ${
                activeCategory === category
                  ? "border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                  : "border-white/10 bg-white/5 text-gray-300 hover:border-blue-400 hover:bg-blue-500/10 hover:text-white"
              }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Technology Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filteredTechnologies.map((technology) => (
          <div
            key={technology.name}
            className="group rounded-2xl border border-white/10 bg-[#0a1430] p-5
              transition-all duration-300 hover:-translate-y-1
              hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10"
          >
            <div className="mb-3 flex items-center gap-3">
              {/* Use your existing original technology icon component here */}
              <TechnologyIcon technology={technology} />

              <h3 className="text-sm font-bold text-white">
                {technology.name}
              </h3>
            </div>

            <p className="text-xs leading-relaxed text-gray-400">
              {technology.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
        }
