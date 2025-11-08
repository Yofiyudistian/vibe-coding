import { LucideProps } from 'lucide-react';
import { AnchorHTMLAttributes } from 'react';

interface SocialLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  Icon: React.ElementType<LucideProps>;
}

export default function SocialLink({ Icon, ...props }: SocialLinkProps) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className="text-muted-foreground transition-colors hover:text-primary"
      {...props}
    >
      <Icon className="h-6 w-6" />
    </a>
  );
}
