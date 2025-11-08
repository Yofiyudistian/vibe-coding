// src/components/ui/project-card.tsx
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
}

interface ProjectCardProps {
  project: Project;
  image?: {
    imageUrl: string;
    imageHint: string;
  };
}

/**
 * Renders a card for a single project, including an image, title, description, tags, and links.
 */
export default function ProjectCard({ project, image }: ProjectCardProps) {
  return (
    <Card className="overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl flex flex-col">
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
  );
}
