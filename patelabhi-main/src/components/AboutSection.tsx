import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Database, Zap, Users } from "lucide-react";

const highlights = [
  { icon: Code2, label: "Clean Code", description: "Maintainable & scalable" },
  { icon: Database, label: "Database Design", description: "SQL & NoSQL expertise" },
  { icon: Zap, label: "Performance", description: "Optimized systems" },
  { icon: Users, label: "Collaboration", description: "Team-oriented approach" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden" ref={containerRef}>
      {/* Parallax decorative element */}
      <motion.div 
        className="absolute top-20 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl"
        style={{ y: backgroundY }}
      />
      
      <div ref={ref} className="container mx-auto px-4 max-w-5xl relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase mb-4 block">
            About Me
          </span>
          <h2 className="section-title">
            Passionate About Building <span className="gradient-text">Backend Systems</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a dedicated Backend Developer with over <span className="text-foreground font-semibold">3 years</span> of 
              hands-on experience in designing and implementing robust server-side solutions that power modern applications.
            </p>
            
            <p className="text-muted-foreground leading-relaxed">
              My expertise lies in building RESTful APIs with <span className="text-primary font-medium">Node.js</span> and <span className="text-primary font-medium">Express.js</span>, 
              architecting database-driven systems using both SQL and NoSQL solutions, and ensuring application performance at scale.
            </p>
            
            <p className="text-muted-foreground leading-relaxed">
              I'm passionate about writing clean, maintainable code and implementing secure authentication systems. 
              I thrive in collaborative environments, working closely with frontend teams to deliver seamless, 
              integrated applications that meet business objectives.
            </p>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="card-minimal p-5 group hover:border-primary/30 transition-all duration-300"
              >
                <motion.div
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <item.icon className="h-8 w-8 text-primary mb-3" />
                </motion.div>
                <h3 className="font-semibold text-foreground mb-1">{item.label}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
