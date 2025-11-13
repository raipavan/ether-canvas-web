import { useEffect, useRef } from "react";
import gsap from "gsap";

interface LoaderProps {
  onLoadComplete: () => void;
}

const Loader = ({ onLoadComplete }: LoaderProps) => {
  const loaderRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Fade in logo
    gsap.from(".loader-logo", {
      opacity: 0,
      y: -20,
      duration: 0.5,
    });

    // Animate progress bar
    gsap.to(progressBarRef.current, {
      width: "100%",
      duration: 2,
      ease: "power2.out",
      onUpdate: function () {
        if (percentRef.current) {
          const progress = Math.round(this.progress() * 100);
          percentRef.current.textContent = `${progress}%`;
        }
      },
    });

    // Set timeout to complete loading
    const timer = setTimeout(() => {
      gsap.to(loaderRef.current, {
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: onLoadComplete,
      });
    }, 2200);

    return () => clearTimeout(timer);
  }, [onLoadComplete]);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-background"
    >
      <div className="w-full max-w-md px-8">
        <div className="loader-logo mb-12 text-center">
          <h1 className="text-6xl font-bold text-gradient text-glow-strong mb-2">
            MILAD
          </h1>
          <p className="text-muted-foreground text-sm tracking-[0.3em]">
            WEB DEVELOPER
          </p>
        </div>

        <div className="relative h-1 w-full overflow-hidden rounded-full bg-muted">
          <div
            ref={progressBarRef}
            className="h-full w-0 bg-gradient-to-r from-primary via-secondary to-accent glow-blue"
          />
        </div>

        <div className="mt-4 text-center">
          <span
            ref={percentRef}
            className="text-2xl font-bold text-primary text-glow"
          >
            0%
          </span>
        </div>
      </div>
    </div>
  );
};

export default Loader;
