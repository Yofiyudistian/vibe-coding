import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import placeholderImages from '@/lib/placeholder-images.json';
import { ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    id: "blog-1",
    title: "Mastering React Hooks",
    description: "A deep dive into useState, useEffect, and custom hooks to make your components cleaner and more reusable.",
    date: "July 15, 2024",
    category: "React",
    slug: "#"
  },
  {
    id: "blog-2",
    title: "The Art of State Management in Next.js",
    description: "Exploring different state management strategies in Next.js, from simple contexts to advanced libraries like Zustand.",
    date: "June 28, 2024",
    category: "Next.js",
    slug: "#"
  },
  {
    id: "blog-3",
    title: "Why TypeScript is a Game-Changer",
    description: "An overview of how TypeScript improves code quality, developer experience, and long-term maintainability.",
    date: "May 10, 2024",
    category: "TypeScript",
    slug: "#"
  },
];

export default function BlogSection() {
  const postImages = new Map(placeholderImages.placeholderImages.filter(p => p.id.startsWith("blog-")).map(p => [p.id, p]));

  return (
    <section id="blog" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl font-bold text-primary">My Blog</h2>
          <p className="mt-2 text-lg text-muted-foreground">Thoughts on web development, technology, and life.</p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => {
            const image = postImages.get(post.id);
            return (
              <Link href={post.slug} key={post.title} className="group block">
                <Card className="overflow-hidden shadow-lg h-full flex flex-col transition-transform duration-300 group-hover:scale-105 group-hover:shadow-xl">
                  {image && (
                    <div className="overflow-hidden">
                      <Image
                        src={image.imageUrl}
                        alt={post.title}
                        width={600}
                        height={400}
                        data-ai-hint={image.imageHint}
                        className="w-full h-48 object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-grow">
                    <CardHeader className="p-0 mb-4">
                      <Badge variant="outline" className="w-fit mb-2">{post.category}</Badge>
                      <CardTitle className="group-hover:text-primary transition-colors">{post.title}</CardTitle>
                      <CardDescription>{post.date}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0 flex-grow">
                      <p className="text-muted-foreground line-clamp-3">{post.description}</p>
                    </CardContent>
                    <CardFooter className="p-0 pt-4">
                      <div className="flex items-center text-primary font-semibold">
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4 transform transition-transform group-hover:translate-x-1" />
                      </div>
                    </CardFooter>
                  </div>
                </Card>
              </Link>
          )})}
        </div>
      </div>
    </section>
  );
}
