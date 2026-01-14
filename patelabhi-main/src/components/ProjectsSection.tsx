import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, Server, Lock, ShoppingCart } from "lucide-react";

const projects = [
  {
    title: "Restaurant Booking Management System",
    description:
      "A comprehensive RESTful API for managing restaurant reservations, table availability, and customer data. Features include real-time booking updates, automated confirmation emails, and admin dashboard endpoints.",
    stack: ["Node.js", "Express.js", "MongoDB", "JWT", "Socket.io"],
    github: "https://github.com",
    live: "https://example.com",
    icon: Server,
    featured: true,
  },
  {
    title: "Secure Authentication API",
    description:
      "Enterprise-grade authentication system with JWT-based access tokens, refresh token rotation, password reset functionality, and role-based access control. Implements OWASP security standards.",
    stack: ["Node.js", "Express.js", "MySQL", "JWT", "bcrypt", "Redis"],
    github: "https://github.com",
    icon: Lock,
    featured: true,
  },
  {
    title: "E-commerce Order Processing API",
    description:
      "Backend service handling order lifecycle, inventory management, and payment gateway integration. Includes webhook handlers for real-time payment status updates.",
    stack: ["Node.js", "Express.js", "MongoDB", "Stripe API"],
    github: "https://github.com",
    live: "https://example.com",
    icon: ShoppingCart,
    featured: false,
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const decorativeY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="projects" className="py-24 bg-background relative overflow-hidden" ref={containerRef}>
      {/* Parallax decorative element */}
      <motion.div 
        className="absolute bottom-20 left-0 w-80 h-80 rounded-full bg-primary/5 blur-3xl"
        style={{ y: decorativeY }}
      />
      
      <div ref={ref} className="container mx-auto px-4 max-w-5xl relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase mb-4 block">
            Portfolio
          </span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle mt-4">
            Backend systems I've built with focus on scalability and security
          </p>
        </motion.div>

        <div className="space-y-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="project-card group"
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                {/* Icon */}
                <motion.div 
                  className="flex-shrink-0"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <project.icon className="h-7 w-7 text-primary" />
                  </div>
                </motion.div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <motion.span 
                        className="px-2 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full whitespace-nowrap"
                        whileHover={{ scale: 1.05 }}
                      >
                        Featured
                      </motion.span>
                    )}
                  </div>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.stack.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1 bg-secondary rounded-md text-xs font-mono text-muted-foreground"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                  
                  {/* <div className="flex gap-3">
                    <Button variant="outline" size="sm" asChild className="group/btn">
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 transition-transform group-hover/btn:scale-110" />
                        View Code
                      </a>
                    </Button>
                    {project.live && (
                      <Button variant="outline" size="sm" asChild className="group/btn">
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 transition-transform group-hover/btn:scale-110" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div> */}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
