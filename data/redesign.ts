export const homeCopy = {
  navigation: [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/#projects" },
    { label: "Certificates", href: "/certificates" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  hero: {
    badge: "Industrial Engineering · Web Development",
    subtitle: "Full-stack developer, Python and C++ programmer, industrial engineering student, and technology enthusiast.",
    tagline: "Engineering student and developer based in Ethiopia.",
    photoCaption: "Learning through engineering studies and software projects.",
  },
  about: {
    description: "I’m Khalil Etana, an Industrial Engineering student and web developer from Ethiopia. My studies shape how I approach problems, while programming gives me a way to build practical tools. I’m interested in Python, C++, web development, and the evolving role of AI in technology.",
    highlights: [
      { title: "Location", detail: "Ethiopia" },
      { title: "Education", detail: "Industrial Engineering, in progress" },
      { title: "Programming", detail: "Python, C++, JavaScript, and TypeScript" },
    ],
  },
  skills: {
    badge: "Skills",
    description: "Technologies and areas of practice reflected in my studies and personal projects.",
  },
  credentials: { badge: "Learning & credentials" },
  blog: { url: "https://khalilettanamoh.blogspot.com" },
  contact: { description: "For project discussions, opportunities, or questions, use the form or email me directly." },
  footer: { line: "Engineer. Developer. Learner." },
} as const;
