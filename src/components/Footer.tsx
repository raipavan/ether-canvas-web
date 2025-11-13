import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Floating particles
      gsap.to(".particle", {
        y: -20,
        opacity: 0.6,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        stagger: {
          each: 0.3,
          from: "random",
        },
      });

      gsap.from(footerRef.current, {
        opacity: 0,
        y: 60,
        filter: "blur(10px)",
        duration: 1,
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative py-12 overflow-hidden border-t border-border/30"
    >
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="particle absolute top-10 left-20 w-2 h-2 rounded-full bg-primary/40 blur-sm" />
        <div className="particle absolute top-20 right-40 w-3 h-3 rounded-full bg-secondary/40 blur-sm" />
        <div className="particle absolute bottom-20 left-1/3 w-2 h-2 rounded-full bg-accent/40 blur-sm" />
        <div className="particle absolute top-1/2 right-20 w-3 h-3 rounded-full bg-primary/40 blur-sm" />
        <div className="particle absolute bottom-10 right-1/4 w-2 h-2 rounded-full bg-secondary/40 blur-sm" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-gradient mb-2">MILAD</h3>
            <p className="text-muted-foreground text-sm">
              Crafting the future, one line at a time
            </p>
          </div>

          <nav className="flex gap-6">
            <button
              onClick={() => scrollToSection("about")}
              className="text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              Contact
            </button>
          </nav>
        </div>

        <div className="mt-8 pt-8 border-t border-border/30 text-center">
          <p className="text-muted-foreground text-sm">
            © 2025 Milad. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
