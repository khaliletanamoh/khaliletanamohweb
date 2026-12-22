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
const learning = "learning" as const;

export const technologyCategories: TechnologyCategory[] = [
  {
    name: "Programming Languages",
    technologies: [
      { name: "Python", description: "General-purpose programming and scripting.", color: "#3776AB", icon: "python", status: using },
      { name: "C", description: "Foundational programming and systems concepts.", color: "#A8B9CC", icon: "c", status: learning },
      { name: "C++", description: "Systems programming and object-oriented fundamentals.", color: "#00599C", icon: "cplusplus", status: using },
      { name: "JavaScript", description: "Interactive programming for the web.", color: "#F7DF1E", icon: "javascript", status: using },
      { name: "TypeScript", description: "Typed JavaScript for reliable applications.", color: "#3178C6", icon: "typescript", status: using },
      { name: "HTML5", description: "Semantic structure for modern websites.", color: "#E34F26", icon: "html5", status: using },
      { name: "CSS3", description: "Responsive styling and interface layouts.", color: "#663399", icon: "css", status: using },
      { name: "SQL", description: "Querying and managing relational data.", color: "#F0A000", mark: "SQL", status: learning },
    ],
  },
  {
    name: "Frontend Development",
    technologies: [
      { name: "React.js", description: "Component-based user interface development.", color: "#61DAFB", icon: "react", status: using },
      { name: "Next.js", description: "React framework for full-stack web applications.", color: "#FFFFFF", icon: "nextdotjs", status: using },
      { name: "Tailwind CSS", description: "Utility-first styling for responsive interfaces.", color: "#06B6D4", icon: "tailwindcss", status: using },
      { name: "Bootstrap", description: "Responsive components and layout utilities.", color: "#7952B3", icon: "bootstrap", status: learning },
      { name: "Framer Motion", description: "Motion and animation for React interfaces.", color: "#0055FF", icon: "framer", status: learning },
      { name: "Vite", description: "Fast development tooling for frontend projects.", color: "#9135FF", icon: "vite", status: learning },
      { name: "React Router", description: "Client-side routing for React applications.", color: "#CA4245", icon: "reactrouter", status: learning },
      { name: "Redux", description: "Predictable state management for applications.", color: "#764ABC", icon: "redux", status: learning },
    ],
  },
  {
    name: "Backend Development",
    technologies: [
      { name: "Node.js", description: "JavaScript runtime for server-side applications.", color: "#5FA04E", icon: "nodedotjs", status: learning },
      { name: "Express.js", description: "Minimal web framework for Node.js services.", color: "#F4F4F4", icon: "express", status: learning },
      { name: "FastAPI", description: "Python framework for building web APIs.", color: "#009688", icon: "fastapi", status: learning },
      { name: "Django", description: "Python framework for data-driven web applications.", color: "#092E20", icon: "django", status: learning },
      { name: "REST APIs", description: "HTTP interfaces for connected applications.", color: "#60A5FA", mark: "API", status: learning },
    ],
  },
  {
    name: "Databases",
    technologies: [
      { name: "PostgreSQL", description: "Relational database for structured application data.", color: "#4169E1", icon: "postgresql", status: learning },
      { name: "MySQL", description: "Relational database management system.", color: "#4479A1", icon: "mysql", status: learning },
      { name: "Supabase", description: "Hosted PostgreSQL platform and backend services.", color: "#3FCF8E", icon: "supabase", status: learning },
      { name: "MongoDB", description: "Document database for flexible data models.", color: "#47A248", icon: "mongodb", status: learning },
      { name: "SQLite", description: "Lightweight, embedded relational database.", color: "#003B57", icon: "sqlite", status: learning },
      { name: "Firebase", description: "Google platform for app data and services.", color: "#DD2C00", icon: "firebase", status: learning },
      { name: "Redis", description: "In-memory data store for fast lookups.", color: "#FF4438", icon: "redis", status: learning },
    ],
  },
  {
    name: "AI & Machine Learning",
    technologies: [
      { name: "OpenAI", description: "AI models and tools for application development.", color: "#74AA9C", mark: "AI", status: learning },
      { name: "Claude AI", description: "Anthropic assistant and language models.", color: "#D97757", icon: "claude", status: learning },
      { name: "Gemini", description: "Google's family of generative AI models.", color: "#8E75B2", icon: "googlegemini", status: learning },
      { name: "Hugging Face", description: "Community tools and models for machine learning.", color: "#FFD21E", icon: "huggingface", status: learning },
      { name: "TensorFlow", description: "Machine learning framework and ecosystem.", color: "#FF6F00", icon: "tensorflow", status: learning },
      { name: "PyTorch", description: "Machine learning framework for model development.", color: "#EE4C2C", icon: "pytorch", status: learning },
      { name: "Scikit-learn", description: "Python tools for classical machine learning.", color: "#F7931E", icon: "scikitlearn", status: learning },
      { name: "LangChain", description: "Framework for building language-model applications.", color: "#7FC8FF", icon: "langchain", status: learning },
    ],
  },
  {
    name: "Development Tools",
    technologies: [
      { name: "Visual Studio Code", description: "Source-code editor and development environment.", color: "#007ACC", mark: "<>", status: learning },
      { name: "GitHub Copilot", description: "AI pair-programming assistant.", color: "#FFFFFF", icon: "githubcopilot", status: learning },
      { name: "Postman", description: "Build and test HTTP API requests.", color: "#FF6C37", icon: "postman", status: learning },
      { name: "Docker", description: "Package applications in portable containers.", color: "#2496ED", icon: "docker", status: learning },
      { name: "ESLint", description: "Find and fix JavaScript and TypeScript issues.", color: "#4B32C3", icon: "eslint", status: learning },
      { name: "Prettier", description: "Consistent formatting for source code.", color: "#F7B93E", icon: "prettier", status: learning },
      { name: "npm", description: "JavaScript package manager and registry.", color: "#CB3837", icon: "npm", status: learning },
      { name: "pnpm", description: "Efficient package manager for JavaScript projects.", color: "#F69220", icon: "pnpm", status: learning },
    ],
  },
  {
    name: "Cloud & Deployment",
    technologies: [
      { name: "Vercel", description: "Platform for deploying web applications.", color: "#FFFFFF", icon: "vercel", status: learning },
      { name: "Netlify", description: "Web hosting and deployment platform.", color: "#00C7B7", icon: "netlify", status: learning },
      { name: "Render", description: "Cloud platform for deploying web services.", color: "#FFFFFF", icon: "render", status: learning },
      { name: "Cloudflare", description: "Network, security, and edge platform.", color: "#F38020", icon: "cloudflare", status: learning },
      { name: "GitHub Pages", description: "Static-site hosting from GitHub repositories.", color: "#FFFFFF", icon: "githubpages", status: learning },
    ],
  },
  {
    name: "Design & UI/UX",
    technologies: [
      { name: "Figma", description: "Collaborative interface and product design.", color: "#F24E1E", icon: "figma", status: learning },
      { name: "Canva", description: "Visual design and presentation creation.", color: "#00C4CC", mark: "Canva", status: learning },
      { name: "Adobe Photoshop", description: "Raster image editing and visual design.", color: "#31A8FF", mark: "Ps", status: learning },
      { name: "Lucide Icons", description: "Open-source icon library for interfaces.", color: "#F56565", icon: "lucide", status: learning },
      { name: "Google Fonts", description: "Web typefaces for readable interfaces.", color: "#4285F4", icon: "googlefonts", status: learning },
    ],
  },
  {
    name: "Mobile Development",
    technologies: [
      { name: "Android Studio", description: "IDE for Android application development.", color: "#3DDC84", icon: "androidstudio", status: learning },
      { name: "Kotlin", description: "Modern language for Android applications.", color: "#7F52FF", icon: "kotlin", status: learning },
      { name: "Java", description: "Object-oriented language used for Android development.", color: "#ED8B00", mark: "Java", status: learning },
      { name: "React Native", description: "React-based framework for native mobile apps.", color: "#61DAFB", icon: "react", status: learning },
      { name: "Expo", description: "Tools and services for React Native apps.", color: "#FFFFFF", icon: "expo", status: learning },
    ],
  },
  {
    name: "Industrial Engineering & Engineering Tools",
    technologies: [
      { name: "MATLAB", description: "Numerical computing and engineering analysis.", color: "#E16737", mark: "MATLAB", status: learning },
      { name: "AutoCAD", description: "Computer-aided design and technical drafting.", color: "#E51050", icon: "autocad", status: learning },
      { name: "Microsoft Excel", description: "Spreadsheets for data and calculations.", color: "#217346", mark: "X", status: learning },
      { name: "Microsoft Word", description: "Document writing and formatting.", color: "#185ABD", mark: "W", status: learning },
      { name: "Microsoft PowerPoint", description: "Presentation design and delivery.", color: "#D24726", mark: "P", status: learning },
      { name: "Microsoft Project", description: "Project planning and schedule management.", color: "#31752F", mark: "P", status: learning },
      { name: "Minitab", description: "Statistical analysis and quality improvement.", color: "#005A9C", mark: "M", status: learning },
      { name: "SolidWorks", description: "3D CAD design and engineering modeling.", color: "#FF0000", mark: "SW", status: learning },
    ],
  },
  {
    name: "Version Control & Collaboration",
    technologies: [
      { name: "Git", description: "Version control for source-code changes.", color: "#F03C2E", icon: "git", status: using },
      { name: "GitHub", description: "Host repositories and collaborate on projects.", color: "#181717", icon: "github", status: using },
      { name: "GitHub Actions", description: "Automate repository workflows and checks.", color: "#2088FF", icon: "githubactions", status: learning },
      { name: "GitLab", description: "Repository hosting and software collaboration.", color: "#FC6D26", icon: "gitlab", status: learning },
      { name: "Markdown", description: "Lightweight syntax for project documentation.", color: "#FFFFFF", icon: "markdown", status: learning },
    ],
  },
];

export const technologyStack = technologyCategories.flatMap((category) =>
  category.technologies.map((technology) => ({
    ...technology,
    category: category.name,
  })),
);
