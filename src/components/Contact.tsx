import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    window.location.href = `mailto:adenabdirahman@gmail.com?subject=Project Inquiry from ${formData.name}&body=${formData.message}`;
  };

  return (
    <section id="contact" className="py-32 lg:py-40 border-t border-border/30">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1]">
            We'd love to hear<br />about your project!
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            {/* Email */}
            <div>
              <span className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                <Mail size={14} />
                Email
              </span>
              <a
                href="mailto:adenabdirahman@gmail.com"
                className="block mt-3 text-xl md:text-2xl text-foreground hover:text-primary transition-colors group"
              >
                <span className="link-underline">adenabdirahman@gmail.com</span>
              </a>
            </div>

            {/* Phone */}
            <div>
              <span className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                <Phone size={14} />
                Phone
              </span>
              <a
                href="tel:+254719108042"
                className="block mt-3 text-xl md:text-2xl text-foreground hover:text-primary transition-colors"
              >
                <span className="link-underline">+254 719 108 042</span>
              </a>
            </div>

            {/* Address */}
            <div>
              <span className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                <MapPin size={14} />
                Address
              </span>
              <address className="mt-3 text-xl md:text-2xl text-foreground not-italic">
                Nairobi, Kenya
              </address>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-6 pt-8 border-t border-border/30">
              {[
                { label: "LinkedIn", href: "https://ke.linkedin.com/in/aden-abdirahman-a802773a1" },
                { label: "GitHub (Personal)", href: "https://github.com/adenvilla" },
                { label: "GitHub (School)", href: "https://github.com/heyaden" },
                { label: "YouTube", href: "https://www.youtube.com/@Ambient_Quran" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 group"
                >
                  {link.label}
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="mb-8">
              <h3 className="font-display text-2xl font-bold mb-2">Tell us more</h3>
              <p className="text-muted-foreground">
                Fill out the form and we'll get back to you as soon as possible.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-2">
                  What is your name?
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent border-b border-border/50 py-3 text-foreground focus:border-primary outline-none transition-colors"
                  placeholder="John Doe"
                  required
                />
              </div>

              {/* Company */}
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-2">
                  What is your company?
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full bg-transparent border-b border-border/50 py-3 text-foreground focus:border-primary outline-none transition-colors"
                  placeholder="Acme Inc."
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-2">
                  What is your email?
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent border-b border-border/50 py-3 text-foreground focus:border-primary outline-none transition-colors"
                  placeholder="john@example.com"
                  required
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-2">
                  Tell us about your project
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full bg-transparent border-b border-border/50 py-3 text-foreground focus:border-primary outline-none transition-colors resize-none"
                  placeholder="I'm looking for..."
                  required
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full sm:w-auto mt-8"
              >
                Send message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
