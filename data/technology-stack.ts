export type TechnologyStatus = "using" | "learning";

export type Technology = {
  name: string;
  description: string;
  color: string;
  icon?: string;
  mark?: string;
  status: TechnologyStatus;
};

export type TechnologyCategory = {
  name: string;
  technologies: Technology[];
};

const using = "using" as const;

export const technologyCategories: TechnologyCategory[] = [
  {
    name: "Programming Languages",
    technologies: [
      { name: "Python", description: "General-purpose programming and scripting.", color: "#3776AB", icon: "python", status: using },
      { name: "C++", description: "Systems programming and object-oriented fundamentals.", color: "#00599C", icon: "cplusplus", status: using },
      { name: "JavaScript", description: "Interactive programming for the web.", color: "#F7DF1E", icon: "javascript", status: using },
      { name: "TypeScript", description: "Typed JavaScript for reliable applications.", color: "#3178C6", icon: "typescript", status: using },
      { name: "HTML5", description: "Semantic structure for modern websites.", color: "#E34F26", icon: "html5", status: using },
      { name: "CSS3", description: "Responsive styling and interface layouts.", color: "#663399", icon: "css", status: using },
    ],
  },
  {
    name: "Frontend Development",
    technologies: [
      { name: "React.js", description: "Component-based user interface development.", color: "#61DAFB", icon: "react", status: using },
      { name: "Next.js", description: "React framework for full-stack web applications.", color: "#FFFFFF", icon: "nextdotjs", status: using },
      { name: "Tailwind CSS", description: "Utility-first styling for responsive interfaces.", color: "#06B6D4", icon: "tailwindcss", status: using },
    ],
  },
  {
    name: "Databases",
    technologies: [
      { name: "Supabase", description: "Hosted PostgreSQL platform and backend services.", color: "#3FCF8E", icon: "supabase", status: using },
      { name: "MongoDB", description: "Document database for flexible data models.", color: "#47A248", icon: "mongodb", status: using },
      { name: "MySQL", description: "Relational database management system.", color: "#4479A1", icon: "mysql", status: using },
      { name: "PostgreSQL", description: "Relational database for structured data.", color: "#4169E1", icon: "postgresql", status: using },
    ],
  },
  {
    name: "Development Tools",
    technologies: [
      { name: "Visual Studio Code", description: "Source-code editor and development environment.", color: "#007ACC", mark: "<>", status: using },
    ],
  },
  {
    name: "Version Control & Collaboration",
    technologies: [
      { name: "Git", description: "Version control for source-code changes.", color: "#F03C2E", icon: "git", status: using },
      { name: "GitHub", description: "Host repositories and collaborate on projects.", color: "#FFFFFF", icon: "github", status: using },
    ],
  },
];

export const technologyStack = technologyCategories.flatMap((category) =>
  category.technologies.map((technology) => ({
    ...technology,
    category: category.name,
  })),
);
