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

export const technologyCategories: TechnologyCategory[] = [
  {
    name: "Programming Languages",
    technologies: [
      {
        name: "Python",
        description: "Programming, automation, and problem-solving.",
        color: "#3776AB",
        icon: "python",
        status: "using",
      },
      {
        name: "C++",
        description: "Object-oriented programming and algorithms.",
        color: "#00599C",
        icon: "cplusplus",
        status: "using",
      },
      {
        name: "JavaScript",
        description: "Interactive and dynamic web development.",
        color: "#F7DF1E",
        icon: "javascript",
        status: "using",
      },
      {
        name: "TypeScript",
        description: "Type-safe JavaScript application development.",
        color: "#3178C6",
        icon: "typescript",
        status: "using",
      },
      {
        name: "HTML5",
        description: "Structuring modern web pages.",
        color: "#E34F26",
        icon: "html5",
        status: "using",
      },
      {
        name: "CSS3",
        description: "Styling and responsive web interfaces.",
        color: "#663399",
        icon: "css",
        status: "using",
      },
    ],
  },

  {
    name: "Frontend Development",
    technologies: [
      {
        name: "React.js",
        description: "Building reusable and interactive user interfaces.",
        color: "#61DAFB",
        icon: "react",
        status: "using",
      },
      {
        name: "Next.js",
        description: "Building modern full-stack web applications.",
        color: "#FFFFFF",
        icon: "nextdotjs",
        status: "using",
      },
      {
        name: "Tailwind CSS",
        description: "Creating responsive interfaces with utility classes.",
        color: "#06B6D4",
        icon: "tailwindcss",
        status: "using",
      },
    ],
  },

  {
    name: "Databases",
    technologies: [
      {
        name: "Supabase",
        description: "Backend services, authentication, and databases.",
        color: "#3FCF8E",
        icon: "supabase",
        status: "using",
      },
      {
        name: "MongoDB",
        description: "Working with document-oriented databases.",
        color: "#47A248",
        icon: "mongodb",
        status: "using",
      },
      {
        name: "MySQL",
        description: "Relational database management.",
        color: "#4479A1",
        icon: "mysql",
        status: "using",
      },
      {
        name: "PostgreSQL",
        description: "Working with advanced relational databases.",
        color: "#4169E1",
        icon: "postgresql",
        status: "using",
      },
    ],
  },

  {
    name: "Development Tools",
    technologies: [
      {
        name: "Visual Studio Code",
        description: "Code editing and software development.",
        color: "#007ACC",
        mark: "<>",
        status: "using",
      },
    ],
  },

  {
    name: "Version Control & Collaboration",
    technologies: [
      {
        name: "Git",
        description: "Version control and source code management.",
        color: "#F03C2E",
        icon: "git",
        status: "using",
      },
      {
        name: "GitHub",
        description: "Code hosting and collaborative development.",
        color: "#FFFFFF",
        icon: "github",
        status: "using",
      },
    ],
  },
];

export const technologyStack = technologyCategories.flatMap(
  (category) =>
    category.technologies.map((technology) => ({
      ...technology,
      category: category.name,
    }))
);
