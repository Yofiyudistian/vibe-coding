// src/components/ui/blog-post-card.tsx
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  slug: string;
}

interface BlogPostCardProps {
  post: BlogPost;
  image?: {
    imageUrl: string;
    imageHint: string;
  };
}

/**
 * Renders a card for a single blog post, including an image, title, description, and a "Read More" link.
 */
export default function BlogPostCard({ post, image }: BlogPostCardProps) {
  return (
    <Link href={post.slug} className="group block">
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
  );
}
