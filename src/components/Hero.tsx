import { motion, Variants } from "framer-motion";
import AnimatedLogo from "./AnimatedLogo";
import { ArrowDown } from "lucide-react";
import NeuralBackground from "./NeuralBackground";

const letterAnimation: Variants = {
  hidden: { opacity: 0, y: 100 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.025,
      duration: 0.7,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
    },
  }),
};

const Hero = () => {
  const line1 = "A brand that";
  const line2 = "keeps up with";
  const line3 = "your ambition.";

  const renderAnimatedText = (text: string, startIndex: number) => {
    return text.split("").map((char, i) => (
      <motion.span
        key={`${startIndex}-${i}`}
        custom={startIndex + i}
        variants={letterAnimation}
        initial="hidden"
        animate="visible"
        className="inline-block"
        style={{ whiteSpace: char === " " ? "pre" : "normal" }}
      >
        {char}
      </motion.span>
    ));
  };

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex flex-col justify-between relative overflow-hidden pt-20">
      {/* Neural Network Background */}
      <NeuralBackground />

      {/* Main Content */}
      <div className="container mx-auto px-6 lg:px-12 relative z-10 flex-1 flex flex-col justify-center">
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8 md:mb-12"
        >
          <span className="text-xs text-muted-foreground uppercase tracking-[0.3em] flex items-center gap-3">
            <span className="w-8 h-[1px] bg-primary" />
            Founder & Product Strategist
          </span>
        </motion.div>

        {/* Animated tagline */}
        <div className="mb-12 md:mb-16">
          <h1 className="font-display text-[clamp(2.5rem,8vw,8rem)] font-bold leading-[0.9] tracking-tight">
            <div className="block overflow-hidden">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              >
                {line1}
              </motion.div>
            </div>
            <div className="block overflow-hidden">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
              >
                {line2}
              </motion.div>
            </div>
            <div className="block overflow-hidden text-primary">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              >
                {line3}
              </motion.div>
            </div>
          </h1>
        </div>

        {/* Bottom row - Description + Logo */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="max-w-sm"
          >
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              Building platform infrastructure that moves money, data, and people across Africa.
            </p>
          </motion.div>

          {/* Spinning Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="hidden md:block"
          >
            <AnimatedLogo className="w-12 h-12" />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 2.2 }}
        className="container mx-auto px-6 lg:px-12 pb-8"
      >
        <button
          onClick={scrollToAbout}
          className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} />
          </motion.div>
          <span className="text-xs uppercase tracking-[0.2em]">Scroll to explore</span>
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;
