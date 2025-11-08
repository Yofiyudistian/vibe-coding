// src/components/sections/portfolio.tsx
import placeholderImages from '@/lib/placeholder-images.json';
import ProjectCard from '@/components/ui/project-card';

const projects = [
  {
    id: "portfolio-1",
    title: "Project Alpha",
    description: "A comprehensive dashboard for data analysis and visualization, built with Next.js and Chart.js.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Chart.js"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "portfolio-2",
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce site with product management, shopping cart, and payment integration.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "portfolio-3",
    title: "Mobile Task Manager",
    description: "A cross-platform mobile app for organizing tasks and improving productivity.",
    tags: ["React Native", "Firebase", "Redux"],
    liveUrl: "#",
    githubUrl: "#",
  },
   {
    id: "portfolio-4",
    title: "AI Writing Assistant",
    description: "An intelligent writing tool that provides suggestions and corrections in real-time.",
    tags: ["Python", "Flask", "OpenAI API", "React"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

/**
 * Renders the portfolio section, showcasing a list of projects in a grid.
 */
export default function PortfolioSection() {
  const projectImages = new Map(placeholderImages.placeholderImages.filter(p => p.id.startsWith("portfolio-")).map(p => [p.id, p]));

  return (
    <section id="portfolio" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl font-bold text-primary">My Portfolio</h2>
          <p className="mt-2 text-lg text-muted-foreground">A selection of my recent work.</p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} image={projectImages.get(project.id)} />
          ))}
        </div>
      </div>
    </section>
  );
}
