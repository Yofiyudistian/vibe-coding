// src/components/sections/blog.tsx
import placeholderImages from '@/lib/placeholder-images.json';
import BlogPostCard from '@/components/ui/blog-post-card';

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

/**
 * Renders the blog section, showcasing a list of recent blog posts.
 */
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
          {blogPosts.map((post) => (
            <BlogPostCard key={post.id} post={post} image={postImages.get(post.id)} />
          ))}
        </div>
      </div>
    </section>
  );
}
