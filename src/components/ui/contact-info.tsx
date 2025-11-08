// src/components/ui/contact-info.tsx
import { LucideProps } from 'lucide-react';

interface ContactInfoProps {
  Icon: React.ElementType<LucideProps>;
  text: string;
}

/**
 * Renders a single piece of contact information with an icon and text.
 */
export default function ContactInfo({ Icon, text }: ContactInfoProps) {
  return (
    <div className="flex items-center gap-4">
      <Icon className="h-6 w-6 text-primary" />
      <p className="text-muted-foreground">{text}</p>
    </div>
  );
}
