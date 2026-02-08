import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import AnimatedLogo from "./AnimatedLogo";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#media", label: "Media" },
  { href: "#capabilities", label: "Capabilities" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#home" className="font-display font-bold text-lg tracking-tight flex items-center gap-2">
              ADEN
              <AnimatedLogo />
            </a>

            {/* Right side - Menu + Contact */}
            <div className="flex items-center gap-6">
              {/* Hamburger Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-foreground hover:text-primary transition-colors"
                aria-label="Toggle menu"
              >
                <Menu size={24} />
              </button>

              {/* Contact Button */}
              <a 
                href="#contact" 
                className="hidden sm:flex btn-outline"
              >
                Contact us
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Full Screen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-background"
          >
            {/* Header in overlay */}
            <div className="container mx-auto px-6 lg:px-12">
              <div className="flex items-center justify-between h-20">
                <a href="#home" onClick={() => setIsOpen(false)} className="font-display font-bold text-lg tracking-tight flex items-center gap-2">
                  ADEN
                  <AnimatedLogo />
                </a>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-foreground hover:text-primary transition-colors"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Menu Content */}
            <div className="container mx-auto px-6 lg:px-12 pt-20">
              <div className="grid lg:grid-cols-2 gap-16">
                {/* Left - Contact Info */}
                <div className="space-y-8">
                  <div>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">Email</span>
                    <a href="mailto:adenabdirahman@gmail.com" className="block mt-2 text-foreground hover:text-primary transition-colors">
                      adenabdirahman@gmail.com
                    </a>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">New client</span>
                    <a href="#contact" onClick={() => setIsOpen(false)} className="block mt-2 text-foreground hover:text-primary transition-colors">
                      Let's talk about your project
                    </a>
                  </div>
                </div>

                {/* Right - Nav Links */}
                <nav className="space-y-4">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                      className="block font-display text-4xl md:text-5xl lg:text-6xl font-bold hover:text-primary transition-colors"
                    >
                      {link.label}
                    </motion.a>
                  ))}
                  <motion.a
                    href="#contact"
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="block font-display text-4xl md:text-5xl lg:text-6xl font-bold hover:text-primary transition-colors"
                  >
                    Contact
                  </motion.a>
                </nav>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
