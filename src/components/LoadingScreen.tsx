import { motion, AnimatePresence } from "framer-motion";
import AnimatedLogo from "./AnimatedLogo";

interface LoadingScreenProps {
  isLoading: boolean;
}

const LoadingScreen = ({ isLoading }: LoadingScreenProps) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
          }}
          className="fixed inset-0 z-[200] bg-background flex items-center justify-center overflow-hidden"
        >
          {/* Orange ambient glow - akis.studio style */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full bg-gradient-radial from-primary/40 via-primary/15 to-transparent blur-3xl" />
            </motion.div>
          </motion.div>

          {/* Center content - akis.studio style with logo + text */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Spinning Logo */}
            <motion.div
              initial={{ scale: 0, rotate: -180, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ 
                duration: 0.8, 
                ease: [0.25, 0.1, 0.25, 1],
                delay: 0.2
              }}
            >
              <AnimatedLogo className="w-12 h-12 md:w-16 md:h-16" />
            </motion.div>

            {/* Brand name with letter animation like akis.studio */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-6 overflow-hidden"
            >
              <motion.div
                initial={{ y: 40 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, delay: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex items-center gap-2"
              >
                <span className="font-display text-xl md:text-2xl font-bold tracking-tight text-foreground">
                  ADEN
                </span>
                <span className="font-display text-xl md:text-2xl font-bold tracking-tight text-primary">
                  STUDIO
                </span>
              </motion.div>
            </motion.div>

            {/* Minimal loading indicator - thin line */}
            <motion.div
              className="mt-8 h-[1px] bg-border/30 overflow-hidden"
              initial={{ width: 0 }}
              animate={{ width: 100 }}
              transition={{ duration: 0.5, delay: 1 }}
            >
              <motion.div
                className="h-full bg-primary"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ 
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          </div>

          {/* Bottom text - akis.studio style */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="absolute bottom-8 left-0 right-0 text-center"
          >
            <span className="text-[10px] text-muted-foreground/50 tracking-[0.3em] uppercase">
              Loading Experience
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
