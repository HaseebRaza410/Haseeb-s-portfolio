
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      
      const { clientX, clientY } = e;
      const { left, top, width, height } = heroRef.current.getBoundingClientRect();
      
      const x = (clientX - left) / width - 0.5;
      const y = (clientY - top) / height - 0.5;
      
      heroRef.current.style.setProperty('--mouse-x', `${x * 20}px`);
      heroRef.current.style.setProperty('--mouse-y', `${y * 20}px`);
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      id="hero" 
      ref={heroRef}
      className="min-h-screen flex items-center relative overflow-hidden"
      style={{
        background: 'radial-gradient(circle at var(--mouse-x, 0px) var(--mouse-y, 0px), var(--primary) 0%, transparent 60%)',
        backgroundSize: '200% 200%',
        backgroundPosition: 'center',
        backgroundBlendMode: 'soft-light',
      }}
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />
      
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center animate-fade-in">
          <p className="text-lg md:text-xl mb-4 text-foreground/80">
            Hello, I'm
          </p>
          <h1 className="mb-6 gradient-text">
            Haseeb Raza
          </h1>
          <p className="text-xl md:text-2xl mb-8 leading-relaxed">
            A passionate <span className="highlight-text">Full-Stack Developer</span> specializing in MERN Stack, JavaScript, and modern web technologies.
          </p>
<p><h6>
  This Portfolio is my experience.</h6></p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="gap-2 text-base" asChild>
              <a href="#projects">
                View Projects <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="gap-2 text-base">
              <Download className="w-4 h-4" /> Download Resume
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#about" aria-label="Scroll down">
          <div className="w-8 h-12 border-2 border-foreground/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-foreground/50 rounded-full" />
          </div>
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
