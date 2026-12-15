export type Project = {
  title: string;
  description: string;
  tags: string[];
  demo: string;
  repo: string;
};

// TODO: replace with my real projects once they're finished.
export const projects: Project[] = [
  {
    title: "This Portfolio (in progress)",
    description:
      "The site you're looking at. Built with Next.js, TypeScript and Tailwind CSS to practice modern frontend development.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    demo: "",
    repo: "https://github.com/Patpat-li",
  },
  {
    title: "Task Tracker (coming soon)",
    description:
      "A simple app to add, finish and filter tasks, with accounts and a database. My first full-stack project.",
    tags: ["React", "Node.js", "SQL"],
    demo: "",
    repo: "https://github.com/Patpat-li",
  },
  {
    title: "Your next project (coming soon)",
    description:
      "A class project, a small tool, or a clone with your own twist. This spot is reserved for it.",
    tags: ["Python", "Git"],
    demo: "",
    repo: "https://github.com/Patpat-li",
  },
];
