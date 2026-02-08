import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-32 lg:py-40">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left - Label */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">About</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-6 leading-[1.1]">
              An approach built on one belief.
            </h2>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <p className="text-muted-foreground text-lg leading-relaxed">
              I don't build apps. I build systems. I'm a Kenyan founder focused on 
              infrastructure-level problems: trust, access, efficiency, and scale.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              My work sits at the intersection of finance, marketplaces, education, 
              and health — where platform-level thinking creates outsized impact.
            </p>

            {/* Principles */}
            <div className="pt-8 border-t border-border/30 space-y-4">
              {[
                "Systems over features",
                "Long-term over short-term",
                "Trust before scale",
                "Design as strategy"
              ].map((principle, i) => (
                <motion.div
                  key={principle}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-4 group cursor-default"
                >
                  <span className="text-primary text-sm">0{i + 1}</span>
                  <span className="text-foreground">{principle}</span>
                  <ArrowUpRight size={14} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
