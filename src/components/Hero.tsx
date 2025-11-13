import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const splineRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    tl.from(headlineRef.current, {
      opacity: 0,
      y: 50,
      filter: "blur(10px)",
      duration: 1,
      ease: "power3.out",
    })
      .from(
        subtitleRef.current,
        {
          opacity: 0,
          y: 30,
          filter: "blur(8px)",
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.5"
      )
      .from(
        ctaRef.current,
        {
          opacity: 0,
          y: 20,
          scale: 0.9,
          duration: 0.6,
          ease: "back.out(1.7)",
        },
        "-=0.3"
      )
      .from(
        splineRef.current,
        {
          opacity: 0,
          x: 100,
          duration: 1.2,
          ease: "power2.out",
        },
        "-=0.8"
      );

    // Floating orb animation
    gsap.to(".glow-orb", {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      stagger: 0.5,
    });
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Spline 3D Background */}
      <div className="absolute inset-0 z-0">
        <iframe
          ref={splineRef}
          src="https://my.spline.design/orb-HPcPINg9AgnRBTc25f7yYUIX/"
          frameBorder="0"
          className="w-full h-full"
        />
      </div>

      {/* Floating glow orbs */}
      <div className="glow-orb absolute top-20 left-20 w-32 h-32 rounded-full bg-primary/20 blur-3xl" />
      <div className="glow-orb absolute bottom-40 right-20 w-40 h-40 rounded-full bg-secondary/20 blur-3xl" />
      <div className="glow-orb absolute top-1/2 left-1/3 w-24 h-24 rounded-full bg-accent/20 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1
          ref={headlineRef}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-gradient text-glow-strong"
        >
          Hi, I'm Pavan
          <br />
          <span className="text-foreground">Web Developer</span>
        </h1>

        <p
          ref={subtitleRef}
          className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
        >
          Crafting immersive digital experiences with cutting-edge technologies
          and creative vision
        </p>

        <div ref={ctaRef}>
          <Button
            size="lg"
            className="group glass-strong hover:glow-blue transition-all duration-300 text-lg px-8 py-6 hover:scale-105"
          >
            Hire Me
            <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">
              →
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
