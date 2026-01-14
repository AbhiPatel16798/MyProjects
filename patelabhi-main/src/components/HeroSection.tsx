import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Download, FolderOpen, ChevronDown } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpeg";
import resume from "@/assets/resume.pdf";
import ThreeBackground from "./ThreeBackground";

const HeroSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  const handleViewProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollDown = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Three.js Background */}
      <ThreeBackground />

      {/* Gradient Overlay for readability */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-background/30 via-background/60 to-background" />

      <motion.div 
        className="container relative z-10 mx-auto px-4 py-20"
        style={{ y, opacity, scale }}
      >
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
          {/* Profile Picture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative w-64 h-64 lg:w-80 lg:h-80">
              {/* Animated glow ring */}
              <motion.div 
                className="absolute inset-0 rounded-full"
                style={{
                  background: "linear-gradient(135deg, hsl(217 91% 50% / 0.3) 0%, hsl(250 80% 60% / 0.3) 100%)",
                  filter: "blur(20px)"
                }}
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 0.8, 0.5] 
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Decorative ring */}
              <motion.div 
                className="absolute inset-0 rounded-full border-2 border-primary/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              {/* Photo container */}
              <div className="absolute inset-4 rounded-full overflow-hidden border-4 border-background shadow-2xl">
                <img 
                  src={profilePhoto} 
                  alt="Abhi Patel - Backend Developer" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Status indicator */}
              <motion.div 
                className="absolute bottom-4 right-4 w-6 h-6 bg-green-500 rounded-full border-4 border-background shadow-lg"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>

          {/* Text Content */}
          <div className="text-center lg:text-left max-w-xl">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-background/80 backdrop-blur-sm text-sm text-muted-foreground shadow-sm">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Available for opportunities in Canada
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Abhi <span className="gradient-text">Patel</span>
            </motion.h1>
            
            {/* Title with Tech Stack */}
            <motion.div 
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="text-xl text-muted-foreground">Backend Developer</span>
              <span className="text-muted-foreground/30">•</span>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-md bg-secondary/80 backdrop-blur-sm text-sm font-mono text-foreground">Node.js</span>
                <span className="px-3 py-1 rounded-md bg-secondary/80 backdrop-blur-sm text-sm font-mono text-foreground">REST APIs</span>
              </div>
            </motion.div>
            
            {/* Summary */}
            <motion.p 
              className="text-lg text-muted-foreground mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Building scalable, secure API-driven systems with <span className="text-foreground font-medium">3+ years</span> of 
              hands-on experience in enterprise and startup environments.
            </motion.p>
            
            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Button variant="hero" size="xl" onClick={handleViewProjects} className="group shadow-lg">
                <FolderOpen className="h-5 w-5 transition-transform group-hover:scale-110" />
                View Projects
              </Button>
              <Button variant="heroOutline" size="xl" asChild className="backdrop-blur-sm">
                <a href={resume} target="_blank" download className="group">
                  <Download className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
                  Download Resume
                </a>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-muted-foreground hover:text-primary transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ 
          opacity: { delay: 1, duration: 0.5 },
          y: { delay: 1.5, duration: 2, repeat: Infinity, ease: "easeInOut" }
        }}
        aria-label="Scroll down"
      >
        <ChevronDown className="h-8 w-8" />
      </motion.button>
    </section>
  );
};

export default HeroSection;
