import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, Calendar } from "lucide-react";

const experiences = [
  {
    title: "Backend Develloper",
    company: "Self Employed",
    period: "2022 – Present",
    location: "Canada",
    responsibilities: [
      "Developed and maintained RESTful APIs using Node.js and Express.js for multiple client projects.",
      "Implemented JWT-based authentication, validation, and error handling to ensure secure backend systems.",
      "Designed and optimized MongoDB and MySQL schemas, improving query performance and data consistency.",
      "Integrated backend services with frontend applications and external APIs.",
    ],
  }, 
  {
    title: "Associate Software Engineer",
    company: "SRkay Consulting Group",
    period: "2019 – 2022",
    location: "India",
    responsibilities: [
      "Designed and developed RESTful APIs using Node.js and Express.js, serving over 10,000 daily active users",
      "Implemented secure authentication systems with JWT tokens and bcrypt password hashing",
      "Optimized MongoDB queries and database schemas, reducing API response times by 40%",
      "Collaborated with frontend developers to define API contracts and ensure seamless integration",
    ],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 bg-[hsl(var(--section-alt))]">
      <div ref={ref} className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase mb-4 block">
            Career
          </span>
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative pb-10"
            >
              {/* Timeline Line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent ml-3" />
              
              {/* Timeline Dot */}
              <div className="absolute left-[-1px] top-2 w-7 h-7 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>

              {/* Content Card */}
              <div className="ml-14 card-minimal p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {exp.title}
                    </h3>
                    <div className="flex items-center gap-2 text-primary mt-1">
                      <Building2 className="h-4 w-4" />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Calendar className="h-4 w-4" />
                    <span>{exp.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-3">
                  {exp.responsibilities.map((resp, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                      className="flex items-start gap-3 text-muted-foreground"
                    >
                      <span className="text-primary mt-1.5 text-lg">›</span>
                      <span className="leading-relaxed">{resp}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
