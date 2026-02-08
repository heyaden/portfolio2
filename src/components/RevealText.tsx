import { useEffect, useRef } from "react";
import { motion, useInView, useAnimation, Variants } from "framer-motion";

interface RevealTextProps {
    children: string;
    className?: string;
    delay?: number;
    duration?: number;
    staggerDelay?: number;
    type?: "lines" | "words" | "chars";
}

const RevealText = ({
    children,
    className = "",
    delay = 0,
    duration = 0.8,
    staggerDelay = 0.03,
    type = "chars"
}: RevealTextProps) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const controls = useAnimation();

    useEffect(() => {
        if (isInView) {
            controls.start("visible");
        }
    }, [isInView, controls]);

    const containerVariants: Variants = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: staggerDelay,
                delayChildren: delay,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: {
            y: "100%",
            opacity: 0,
        },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration,
                ease: [0.25, 0.1, 0.25, 1],
            },
        },
    };

    const splitText = () => {
        if (type === "words") {
            return children.split(" ").map((word, i) => (
                <span key={i} className="inline-block overflow-hidden">
                    <motion.span
                        className="inline-block"
                        variants={itemVariants}
                        style={{ whiteSpace: "pre" }}
                    >
                        {word}{" "}
                    </motion.span>
                </span>
            ));
        }

        if (type === "chars") {
            return children.split("").map((char, i) => (
                <span key={i} className="inline-block overflow-hidden">
                    <motion.span
                        className="inline-block"
                        variants={itemVariants}
                        style={{ whiteSpace: char === " " ? "pre" : "normal" }}
                    >
                        {char}
                    </motion.span>
                </span>
            ));
        }

        // lines - split by space but treat as one line
        return (
            <span className="inline-block overflow-hidden">
                <motion.span className="inline-block" variants={itemVariants}>
                    {children}
                </motion.span>
            </span>
        );
    };

    return (
        <motion.div
            ref={ref}
            className={className}
            variants={containerVariants}
            initial="hidden"
            animate={controls}
        >
            {splitText()}
        </motion.div>
    );
};

export default RevealText;
