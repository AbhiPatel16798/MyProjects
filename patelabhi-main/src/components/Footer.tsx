import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border bg-background">
      <div className="container mx-auto px-4">
        <motion.div 
          className="flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            © {currentYear} Abhi Patel. Built with 
            <Heart className="h-3 w-3 text-red-500 fill-red-500" /> 
            and code.
          </p>
          <p className="text-sm text-muted-foreground font-mono">
            <span className="text-primary">&lt;/&gt;</span> Backend Developer
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
