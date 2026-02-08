import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Risiti",
    category: "Financial Infrastructure",
    description: "A platform to securely store and verify transaction histories to create trusted financial identities.",
    status: "Concept",
  },
  {
    number: "02",
    name: "Homi",
    category: "Property Marketplace",
    description: "Mobile-first PWA connecting landlords and tenants directly, removing brokers and opacity.",
    status: "MVP",
  },
  {
    number: "03",
    name: "Anatomy Uncovered",
    category: "Medical Education",
    description: "Structured, searchable anatomy notes PWA for medical students with offline reading capability.",
    status: "Development",
  },
  {
    number: "04",
    name: "Razmo Healthcare",
    category: "Client Work",
    description: "Professional web presence for a Nairobi clinic & pharmacy to increase trust and bookings.",
    status: "Live",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-32 lg:py-40 border-t border-border/30">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <span className="section-label">Projects</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-6 leading-[1.1]">
            From strategy to launch.
          </h2>
        </motion.div>

        {/* Project List */}
        <div className="space-y-0">
          {projects.map((project, index) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group border-t border-border/30 py-8 cursor-pointer"
            >
              <div className="flex items-start justify-between gap-8">
                <div className="flex items-start gap-8 flex-1">
                  <span className="text-primary text-sm font-medium pt-1">{project.number}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="font-display text-2xl md:text-3xl font-bold group-hover:text-primary transition-colors">
                        {project.name}
                      </h3>
                      <span className="text-xs uppercase tracking-wider text-muted-foreground bg-card px-3 py-1 rounded-full">
                        {project.status}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm mb-2">{project.category}</p>
                    <p className="text-muted-foreground max-w-xl leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {project.description}
                    </p>
                  </div>
                </div>
                <ArrowUpRight 
                  size={24} 
                  className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all shrink-0" 
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
