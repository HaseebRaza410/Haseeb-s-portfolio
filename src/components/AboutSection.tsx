import { CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Haseeb from "../assets/Haseeb Raza.jpg"; // ✅ Import your image here

const AboutSection = () => {
  const skills = [
    "JavaScript/TypeScript",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Next.js",
    "Tailwind CSS",
    "REST APIs",
    "GraphQL",
    "Git/GitHub",
    "AWS",
    "Docker",
  ];

  return (
    <section id="about" className="py-20 bg-muted/50">
      <div className="section-container">
        <h2 className="section-title">About Haseeb</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="w-full h-full bg-gradient-to-tr from-primary/80 to-secondary/80 rounded-2xl absolute -right-4 -bottom-4" />
              <div className="w-full h-full overflow-hidden rounded-2xl relative bg-muted border-2 border-border">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${Haseeb})` }}
                />
              </div>
            </div>
          </div>

          <div className="space-y-6 animate-slide-in-right">
            <h3 className="text-2xl font-bold">
              I build exceptional digital experiences
            </h3>

            <div className="space-y-4 text-foreground/80">
              <p>
                Since beginning my journey as a developer 5 years ago, I've worked on a diverse range of web projects, from small business websites to complex enterprise applications.
              </p>
              <p>
                I believe that great software is built at the intersection of technical excellence and empathetic user experience. I'm passionate about creating solutions that not only meet technical requirements but also delight users.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to open source, or sharing my knowledge through technical writing and mentoring.
              </p>
            </div>

            <Card className="border-none shadow-lg">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold mb-4">Skills & Expertise</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {skills.map((skill, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="text-primary w-4 h-4" />
                      <span className="text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
