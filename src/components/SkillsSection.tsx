
import { useRef, useEffect } from "react";

interface Skill {
  name: string;
  icon: string;
  color: string;
}

const SkillsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const frontendSkills: Skill[] = [
    { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", color: "#E34F26" },
    { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", color: "#1572B6" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", color: "#F7DF1E" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", color: "#3178C6" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", color: "#61DAFB" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", color: "#000000" },
    { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg", color: "#06B6D4" },
  ];
  
  const backendSkills: Skill[] = [
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", color: "#339933" },
    { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", color: "#000000" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", color: "#47A248" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", color: "#4169E1" },
    { name: "GraphQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg", color: "#E10098" },
  ];
  
  const toolsSkills: Skill[] = [
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", color: "#F05032" },
    { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", color: "#2496ED" },
    { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg", color: "#232F3E" },
    { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg", color: "#FFCA28" },
    { name: "Jest", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg", color: "#C21325" },
  ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const cards = containerRef.current.querySelectorAll(".skill-card");
      const containerRect = containerRef.current.getBoundingClientRect();
      
      cards.forEach((card) => {
        const cardElement = card as HTMLElement;
        const cardRect = cardElement.getBoundingClientRect();
        
        const cardCenterX = cardRect.left + cardRect.width / 2;
        const cardCenterY = cardRect.top + cardRect.height / 2;
        
        const distanceX = (e.clientX - cardCenterX) / containerRect.width;
        const distanceY = (e.clientY - cardCenterY) / containerRect.height;
        
        const rotateX = distanceY * -10;
        const rotateY = distanceX * 10;
        
        cardElement.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        
        const glare = cardElement.querySelector(".skill-card-glare") as HTMLElement;
        if (glare) {
          const glareX = (e.clientX - cardRect.left) / cardRect.width * 100;
          const glareY = (e.clientY - cardRect.top) / cardRect.height * 100;
          
          glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 70%)`;
        }
      });
    };
    
    const handleMouseLeave = () => {
      if (!containerRef.current) return;
      
      const cards = containerRef.current.querySelectorAll(".skill-card");
      
      cards.forEach((card) => {
        const cardElement = card as HTMLElement;
        cardElement.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
        
        const glare = cardElement.querySelector(".skill-card-glare") as HTMLElement;
        if (glare) {
          glare.style.background = "none";
        }
      });
    };
    
    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseleave", handleMouseLeave);
      
      return () => {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, []);

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="section-container">
        <h2 className="section-title">Tech Stack & Skills</h2>
        
        <div ref={containerRef} className="space-y-12">
          <div>
            <h3 className="text-xl font-semibold mb-6 text-center">Frontend Development</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {frontendSkills.map((skill, index) => (
                <div
                  key={index}
                  className="skill-card bg-card relative overflow-hidden rounded-lg p-4 flex flex-col items-center justify-center transition-all duration-300 ease-out border border-border/50"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="skill-card-glare absolute inset-0 pointer-events-none"></div>
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="w-12 h-12 mb-3"
                    style={{ filter: "drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.1))" }}
                  />
                  <p className="font-medium text-sm text-center">{skill.name}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-6 text-center">Backend Development</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {backendSkills.map((skill, index) => (
                <div
                  key={index}
                  className="skill-card bg-card relative overflow-hidden rounded-lg p-4 flex flex-col items-center justify-center transition-all duration-300 ease-out border border-border/50"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="skill-card-glare absolute inset-0 pointer-events-none"></div>
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="w-12 h-12 mb-3"
                    style={{ filter: "drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.1))" }}
                  />
                  <p className="font-medium text-sm text-center">{skill.name}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-6 text-center">Tools & Platforms</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {toolsSkills.map((skill, index) => (
                <div
                  key={index}
                  className="skill-card bg-card relative overflow-hidden rounded-lg p-4 flex flex-col items-center justify-center transition-all duration-300 ease-out border border-border/50"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="skill-card-glare absolute inset-0 pointer-events-none"></div>
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="w-12 h-12 mb-3"
                    style={{ filter: "drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.1))" }}
                  />
                  <p className="font-medium text-sm text-center">{skill.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
