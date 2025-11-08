// src/components/ui/education-item.tsx
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';

interface Education {
  institution: string;
  degree: string;
  period: string;
  description: string;
}

interface EducationItemProps {
  education: Education;
}

/**
 * Renders a single education item in a card, including the degree, institution, period, and description.
 */
export default function EducationItem({ education }: EducationItemProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>{education.degree}</CardTitle>
            <CardDescription className="pt-1">{education.institution}</CardDescription>
          </div>
          <p className="text-sm text-muted-foreground pt-1">{education.period}</p>
        </div>
      </CardHeader>
      <CardContent>
        <p>{education.description}</p>
      </CardContent>
    </Card>
  );
}
