import { Code2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-secondary/30">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center justify-between sm:flex-row">
          <div className="flex items-center gap-2">
             <Code2 className="h-5 w-5 text-primary" />
             <span className="font-bold font-headline">Personal Gateway</span>
          </div>
          <p className="text-sm text-muted-foreground mt-4 sm:mt-0">
            &copy; {new Date().getFullYear()} Alex Doe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
