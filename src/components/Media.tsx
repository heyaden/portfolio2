import { motion } from "framer-motion";
import { Play, Users, Eye, Globe, ArrowUpRight } from "lucide-react";

const Media = () => {
  return (
    <section id="media" className="py-32 lg:py-40 border-t border-border/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Media</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-6 leading-[1.1]">
              Quran Ambience
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mt-8 max-w-md">
              A global digital platform focused on immersive Quranic audio and 
              spiritual ambience. Proof of capability in building and scaling 
              audience engines.
            </p>

            <a
              href="https://www.youtube.com/@Ambient_Quran"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 text-foreground group"
            >
              <Play size={16} className="text-primary" />
              <span className="link-underline">Visit Channel</span>
              <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Users, value: "250K+", label: "Subscribers" },
                { icon: Eye, value: "Millions", label: "Views" },
                { icon: Globe, value: "Global", label: "Reach" },
              ].map((stat, i) => (
                <div key={stat.label} className="text-center p-6 card-minimal rounded-lg">
                  <stat.icon className="w-5 h-5 mx-auto mb-3 text-primary" />
                  <div className="font-display font-bold text-2xl">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="card-minimal rounded-lg p-8">
              <h3 className="text-sm font-medium mb-6 text-muted-foreground">Skills Developed</h3>
              <div className="space-y-3">
                {[
                  "Algorithm & retention optimization",
                  "Scalable content pipelines",
                  "Distribution strategy",
                  "Audience psychology",
                ].map((skill, i) => (
                  <div key={skill} className="flex items-center gap-3 text-sm">
                    <span className="w-1 h-1 rounded-full bg-primary" />
                    <span className="text-muted-foreground">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Media;
