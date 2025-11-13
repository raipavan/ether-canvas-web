import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "@phosphor-icons/react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project5 from "@/assets/project-5.jpg";
import project6 from "@/assets/project-6.jpg";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Modern shopping experience with seamless checkout",
    image: project1,
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "AI Chat Assistant",
    description: "Intelligent conversational interface powered by AI",
    image: project2,
    tech: ["React", "Python", "OpenAI"],
  },
  {
    title: "Crypto Dashboard",
    description: "Real-time cryptocurrency trading analytics",
    image: project3,
    tech: ["React", "WebSocket", "D3.js"],
  },
  {
    title: "Social Analytics",
    description: "Comprehensive social media metrics platform",
    image: project4,
    tech: ["React", "GraphQL", "PostgreSQL"],
  },
  {
    title: "Fitness Tracker",
    description: "Personal workout and health monitoring app",
    image: project5,
    tech: ["React Native", "Firebase", "ML"],
  },
  {
    title: "Real Estate Portal",
    description: "Premium property listing and management",
    image: project6,
    tech: ["React", "Next.js", "Mapbox"],
  },
];

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 50,
        filter: "blur(10px)",
        duration: 1,
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
        },
      });

      gsap.from(".project-card", {
        opacity: 0,
        y: 60,
        scale: 0.9,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="py-24 relative">
      <div className="container mx-auto px-4">
        <h2
          ref={titleRef}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-gradient"
        >
          Featured Projects
        </h2>

        <div className="projects-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card group glass hover:glass-strong rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-105 hover:glow-blue"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-glow group-hover:text-gradient transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 rounded-full glass border border-primary/30 text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Button
                  variant="ghost"
                  className="group/btn w-full hover:bg-primary/10"
                >
                  View Project
                  <ArrowRight
                    weight="bold"
                    className="ml-2 group-hover/btn:translate-x-1 transition-transform duration-300"
                  />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
