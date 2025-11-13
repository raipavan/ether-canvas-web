import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { GithubLogo, LinkedinLogo, TwitterLogo } from "@phosphor-icons/react";
import { toast } from "sonner";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-title", {
        opacity: 0,
        y: 50,
        filter: "blur(10px)",
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      gsap.from(".form-input", {
        opacity: 0,
        x: -30,
        stagger: 0.1,
        duration: 0.6,
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 80%",
        },
      });

      gsap.from(".social-icon", {
        opacity: 0,
        scale: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".social-icons",
          start: "top 90%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-24 relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <h2 className="contact-title text-4xl md:text-5xl font-bold text-center mb-16 text-gradient">
          Get In Touch
        </h2>

        <div className="max-w-2xl mx-auto">
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div className="form-input">
              <Input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="glass-strong focus:glow-blue transition-all duration-300 h-12"
              />
            </div>

            <div className="form-input">
              <Input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="glass-strong focus:glow-blue transition-all duration-300 h-12"
              />
            </div>

            <div className="form-input">
              <Textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="glass-strong focus:glow-blue transition-all duration-300 resize-none"
              />
            </div>

            <div className="form-input">
              <Button
                type="submit"
                size="lg"
                className="w-full glass-strong hover:glow-blue transition-all duration-300 hover:scale-105"
              >
                Send Message
              </Button>
            </div>
          </form>

          <div className="social-icons flex justify-center gap-6 mt-12">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon glass-strong p-4 rounded-full hover:glow-blue hover:scale-110 transition-all duration-300 group"
            >
              <GithubLogo
                weight="fill"
                size={24}
                className="text-foreground group-hover:text-primary transition-colors duration-300"
              />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon glass-strong p-4 rounded-full hover:glow-blue hover:scale-110 transition-all duration-300 group"
            >
              <LinkedinLogo
                weight="fill"
                size={24}
                className="text-foreground group-hover:text-primary transition-colors duration-300"
              />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon glass-strong p-4 rounded-full hover:glow-blue hover:scale-110 transition-all duration-300 group"
            >
              <TwitterLogo
                weight="fill"
                size={24}
                className="text-foreground group-hover:text-primary transition-colors duration-300"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
