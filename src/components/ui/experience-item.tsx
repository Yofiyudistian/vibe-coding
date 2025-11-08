// src/components/ui/experience-item.tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  responsibilities: string[];
}

interface ExperienceItemProps {
  experience: Experience;
  value: string;
}

/**
 * Renders a single experience item in an accordion, including the role, company, period, and responsibilities.
 */
export default function ExperienceItem({ experience, value }: ExperienceItemProps) {
  return (
    <AccordionItem value={value} className="border rounded-lg bg-card">
      <AccordionTrigger className="p-6 hover:no-underline">
        <div className="flex justify-between w-full items-center">
          <div className="text-left">
            <h3 className="font-semibold text-lg">{experience.role}</h3>
            <p className="text-sm text-muted-foreground">{experience.company}</p>
          </div>
          <p className="text-sm text-muted-foreground self-start pt-1 hidden sm:block">{experience.period}</p>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-6">
        <p className="mb-4">{experience.description}</p>
        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
          {experience.responsibilities.map((resp, i) => <li key={i}>{resp}</li>)}
        </ul>
      </AccordionContent>
    </AccordionItem>
  );
}
