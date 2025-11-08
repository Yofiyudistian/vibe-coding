import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Twitter, Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import placeholderImages from '@/lib/placeholder-images.json';

const skills = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Firebase', 'GraphQL', 'Docker'
];

export default function HeroSection() {
  const heroImage = placeholderImages.placeholderImages.find(p => p.id === "hero-image");

  return (
    <section id="home" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div className="order-2 text-center md:order-1 md:text-left">
            <h1 className="mb-4 font-headline text-4xl font-bold text-primary md:text-5xl lg:text-6xl">
              Hi, I'm Alex Doe
            </h1>
            <p className="mb-6 text-xl text-muted-foreground">
              A passionate Full-Stack Developer creating modern and responsive web applications.
            </p>
            <div className="mb-8 flex flex-wrap gap-2 justify-center md:justify-start">
              {skills.map(skill => (
                <Badge key={skill} variant="secondary" className="text-sm">{skill}</Badge>
              ))}
            </div>
            <div className="flex flex-col gap-4 sm:flex-row justify-center md:justify-start">
              <Button size="lg" asChild>
                <a href="#contact">
                  Get in Touch
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="/resume.pdf" download>
                  <Download className="mr-2 h-4 w-4" />
                  Download CV
                </a>
              </Button>
            </div>
            <div className="mt-8 flex items-center justify-center gap-4 md:justify-start">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
                <Github className="h-6 w-6" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div className="order-1 flex justify-center md:order-2">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt="Alex Doe"
                width={400}
                height={400}
                data-ai-hint={heroImage.imageHint}
                className="rounded-full object-cover shadow-lg border-8 border-secondary"
                priority
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
