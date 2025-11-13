import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import profileImage from "@/assets/profile.jpg";
import {
  Code,
  PaintBrush,
  Rocket,
  Sparkle,
  Cpu,
  Database,
} from "@phosphor-icons/react";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "HTML5", icon: Code },
  { name: "CSS3", icon: PaintBrush },
  { name: "JavaScript", icon: Sparkle },
  { name: "React", icon: Rocket },
  { name: "Node.js", icon: Cpu },
  { name: "MongoDB", icon: Database },
];

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section fade in
      gsap.from(sectionRef.current, {
        opacity: 0,
        filter: "blur(10px)",
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Image animation
      gsap.from(imageRef.current, {
        x: -100,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 80%",
        },
      });

      // Content animation
      gsap.from(contentRef.current, {
        x: 100,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
        },
      });

      // Skills stagger animation
      gsap.from(".skill-item", {
        opacity: 0,
        y: 30,
        scale: 0.8,
        stagger: 0.1,
        duration: 0.6,
        scrollTrigger: {
          trigger: skillsRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gradient">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Profile Image */}
          <div ref={imageRef} className="relative group">
            <div className="relative w-80 h-80 mx-auto">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-secondary to-accent blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
              <div className="relative w-full h-full rounded-full overflow-hidden glass-strong border-2 border-primary/30 group-hover:scale-105 group-hover:rotate-3 transition-all duration-500">
                <img
                  src={profileImage}
                  alt="Milad - Web Developer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef}>
            <h3 className="text-3xl font-bold mb-4 text-glow">
              Passionate Developer
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              With over 5 years of experience in web development, I specialize
              in creating stunning, high-performance applications that push the
              boundaries of what's possible on the web. I blend creativity with
              technical expertise to deliver exceptional digital experiences.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              My passion lies in exploring new technologies and crafting
              innovative solutions that not only meet but exceed client
              expectations. Every project is an opportunity to create something
              extraordinary.
            </p>

            {/* Skills Grid */}
            <div ref={skillsRef} className="grid grid-cols-3 gap-4">
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="skill-item glass hover:glass-strong p-4 rounded-xl flex flex-col items-center gap-2 group cursor-pointer hover:scale-110 transition-all duration-300 hover:glow-blue"
                >
                  <skill.icon
                    weight="light"
                    size={32}
                    className="text-primary group-hover:text-accent transition-colors duration-300"
                  />
                  <span className="text-sm font-medium">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
