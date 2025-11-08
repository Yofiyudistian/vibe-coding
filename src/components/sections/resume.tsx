// src/components/sections/resume.tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Briefcase, GraduationCap } from 'lucide-react';
import { Accordion } from '@/components/ui/accordion';
import ExperienceItem from '@/components/ui/experience-item';
import EducationItem from '@/components/ui/education-item';

const experiences = [
  {
    company: "Tech Solutions Inc.",
    role: "Senior Full-Stack Developer",
    period: "2020 - Present",
    description: "Led the development of scalable web applications and mentored junior developers.",
    responsibilities: [
      "Architected and developed new features for a SaaS platform using Next.js and GraphQL.",
      "Improved application performance by 30% through code optimization and database query tuning.",
      "Collaborated with cross-functional teams to define, design, and ship new features.",
      "Implemented a comprehensive testing suite, increasing code coverage to 90%."
    ]
  },
  {
    company: "Web Innovators",
    role: "Mid-Level Frontend Developer",
    period: "2018 - 2020",
    description: "Focused on creating responsive and user-friendly interfaces for various clients.",
    responsibilities: [
      "Translated UI/UX design wireframes to high-quality code.",
      "Developed and maintained reusable component libraries in React.",
      "Worked with RESTful APIs to integrate back-end services.",
      "Participated in code reviews to maintain high-quality code standards."
    ]
  },
];

const education = [
  {
    institution: "University of Technology",
    degree: "Master of Science in Computer Science",
    period: "2016 - 2018",
    description: "Specialized in software engineering and artificial intelligence."
  },
  {
    institution: "State College",
    degree: "Bachelor of Science in Information Technology",
    period: "2012 - 2016",
    description: "Focused on web development fundamentals and database management."
  }
];

/**
 * Renders the resume section, including work experience and education in a tabbed interface.
 */
export default function ResumeSection() {
  return (
    <section id="resume" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl font-bold text-primary">My Resume</h2>
          <p className="mt-2 text-lg text-muted-foreground">A summary of my professional journey.</p>
        </div>
        <Tabs defaultValue="experience" className="w-full max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="experience">
              <Briefcase className="mr-2 h-4 w-4" /> Experience
            </TabsTrigger>
            <TabsTrigger value="education">
              <GraduationCap className="mr-2 h-4 w-4" /> Education
            </TabsTrigger>
          </TabsList>
          <TabsContent value="experience" className="mt-8">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {experiences.map((exp, index) => (
                <ExperienceItem key={index} experience={exp} value={`item-${index}`} />
              ))}
            </Accordion>
          </TabsContent>
          <TabsContent value="education" className="mt-8">
            <div className="space-y-6">
              {education.map((edu, index) => (
                <EducationItem key={index} education={edu} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
