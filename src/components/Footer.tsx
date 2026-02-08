import { motion } from "framer-motion";

interface FooterProps {
  className?: string;
}

const Footer = ({ className = "" }: FooterProps) => {
  return (
    <footer className={`py-8 border-t border-border/30 ${className}`}>
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Aden Abdirahman
          </p>
          
          <p className="text-xs text-muted-foreground/60">
            Building digital systems for Africa.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
