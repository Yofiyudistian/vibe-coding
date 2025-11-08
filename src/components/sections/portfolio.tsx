import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';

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
          {projects.map((project) => {
            const image = projectImages.get(project.id);
            return (
            <Card key={project.title} className="overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl flex flex-col">
              {image && (
                 <Image
                    src={image.imageUrl}
                    alt={project.title}
                    width={600}
                    height={400}
                    data-ai-hint={image.imageHint}
                    className="w-full h-60 object-cover"
                  />
              )}
              <div className="flex flex-col flex-grow p-6">
                <CardHeader className="p-0 mb-4">
                  <CardTitle>{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 flex-grow">
                  <p className="mb-4 text-muted-foreground">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="p-0 pt-6 flex justify-end gap-2">
                  <Button variant="outline" asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                    </a>
                  </Button>
                  <Button variant="ghost" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" /> Code
                    </a>
                  </Button>
                </CardFooter>
              </div>
            </Card>
          )})}
        </div>
      </div>
    </section>
  );
}
