import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Server, Database, Code, Wrench } from "lucide-react";

const skillGroups = [
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express.js", "RESTful API design & integration", "Authentication & Authorization (JWT, role-based access)", "Server-side validation & error handling"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MongoDB", "MySQL", "Database schema design & optimization", "PostgreSQL", "Redis"],
  },
  {
    title: "Languages",
    icon: Code,
    skills: ["JavaScript (ES6+)", "TypeScript", "PHP", "Python"],
  },
  {
    title: "Tools & DevOps",
    icon: Wrench,
    skills: ["Git", "Docker", "GitLab CI/CD", "Postman", "AWS"],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const decorativeX = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <section id="skills" className="py-24 bg-[hsl(var(--section-alt))] relative overflow-hidden" ref={containerRef}>
      {/* Parallax decorative elements */}
      <motion.div 
        className="absolute top-0 left-0 w-64 h-64 rounded-full bg-primary/5 blur-3xl"
        style={{ x: decorativeX }}
      />
      
      <div ref={ref} className="container mx-auto px-4 max-w-5xl relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase mb-4 block">
            Tech Stack
          </span>
          <h2 className="section-title">
            Technical <span className="gradient-text">Expertise</span>
          </h2>
          <p className="section-subtitle mt-4">
            Technologies I work with to build robust backend systems
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              whileHover={{ y: -5 }}
              className="card-minimal p-6 group"
            >
              <div className="flex items-center gap-3 mb-5">
                <motion.div 
                  className="p-2 rounded-lg bg-primary/10 text-primary"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <group.icon className="h-5 w-5" />
                </motion.div>
                <h3 className="text-lg font-semibold text-foreground">
                  {group.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: groupIndex * 0.1 + skillIndex * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    className="skill-tag cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
