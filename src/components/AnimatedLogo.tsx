import { motion } from "framer-motion";

interface AnimatedLogoProps {
  className?: string;
}

const AnimatedLogo = ({ className = "" }: AnimatedLogoProps) => {
  return (
    <motion.svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      animate={{ rotate: 360 }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {/* Orange flower/pinwheel shape like akis.studio */}
      <path
        d="M12 2C12 2 14 6 12 8C10 6 12 2 12 2Z"
        fill="hsl(28, 100%, 50%)"
      />
      <path
        d="M12 2C12 2 14 6 12 8C10 6 12 2 12 2Z"
        fill="hsl(28, 100%, 50%)"
        transform="rotate(45 12 12)"
      />
      <path
        d="M12 2C12 2 14 6 12 8C10 6 12 2 12 2Z"
        fill="hsl(28, 100%, 50%)"
        transform="rotate(90 12 12)"
      />
      <path
        d="M12 2C12 2 14 6 12 8C10 6 12 2 12 2Z"
        fill="hsl(28, 100%, 50%)"
        transform="rotate(135 12 12)"
      />
      <path
        d="M12 2C12 2 14 6 12 8C10 6 12 2 12 2Z"
        fill="hsl(28, 100%, 50%)"
        transform="rotate(180 12 12)"
      />
      <path
        d="M12 2C12 2 14 6 12 8C10 6 12 2 12 2Z"
        fill="hsl(28, 100%, 50%)"
        transform="rotate(225 12 12)"
      />
      <path
        d="M12 2C12 2 14 6 12 8C10 6 12 2 12 2Z"
        fill="hsl(28, 100%, 50%)"
        transform="rotate(270 12 12)"
      />
      <path
        d="M12 2C12 2 14 6 12 8C10 6 12 2 12 2Z"
        fill="hsl(28, 100%, 50%)"
        transform="rotate(315 12 12)"
      />
    </motion.svg>
  );
};

export default AnimatedLogo;
