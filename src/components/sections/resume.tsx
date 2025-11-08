import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Briefcase, GraduationCap } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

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
                <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg bg-card">
                  <AccordionTrigger className="p-6 hover:no-underline">
                    <div className="flex justify-between w-full items-center">
                      <div className="text-left">
                        <h3 className="font-semibold text-lg">{exp.role}</h3>
                        <p className="text-sm text-muted-foreground">{exp.company}</p>
                      </div>
                      <p className="text-sm text-muted-foreground self-start pt-1 hidden sm:block">{exp.period}</p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6">
                    <p className="mb-4">{exp.description}</p>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                      {exp.responsibilities.map((resp, i) => <li key={i}>{resp}</li>)}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </TabsContent>
          <TabsContent value="education" className="mt-8">
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="shadow-sm">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{edu.degree}</CardTitle>
                        <CardDescription className="pt-1">{edu.institution}</CardDescription>
                      </div>
                      <p className="text-sm text-muted-foreground pt-1">{edu.period}</p>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p>{edu.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
