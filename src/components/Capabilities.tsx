import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const capabilities = [
  {
    number: "01",
    title: "Strategy & Business",
    items: ["Market analysis", "Platform economics", "Pitch strategy", "Regulatory thinking"],
  },
  {
    number: "02",
    title: "Product & Design",
    items: ["Systems architecture", "UX systems", "PWA design", "Data flows & APIs"],
  },
  {
    number: "03",
    title: "Growth & Distribution",
    items: ["Algorithm optimization", "Retention engineering", "Growth loops", "Content pipelines"],
  },
  {
    number: "04",
    title: "Delivery",
    items: ["No-code & code hybrid", "Rapid prototyping", "Production pipelines", "Quality assurance"],
  },
];

const Capabilities = () => {
  return (
    <section id="capabilities" className="py-32 lg:py-40 border-t border-border/30">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <span className="section-label">Capabilities</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-6 leading-[1.1]">
            Full-stack execution.
          </h2>
        </motion.div>

        {/* Capabilities Grid */}
        <div className="grid md:grid-cols-2 gap-px bg-border/30">
          {capabilities.map((cap, index) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-background p-8 lg:p-12 group cursor-default"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="text-primary text-sm font-medium">{cap.number}</span>
                <ArrowUpRight size={16} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="font-display text-xl font-bold mb-6">{cap.title}</h3>
              <ul className="space-y-2">
                {cap.items.map((item) => (
                  <li key={item} className="text-muted-foreground text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
