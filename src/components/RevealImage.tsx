import { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";

interface RevealImageProps {
    src: string;
    alt: string;
    className?: string;
    delay?: number;
}

const RevealImage = ({ src, alt, className = "", delay = 0 }: RevealImageProps) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const controls = useAnimation();

    useEffect(() => {
        if (isInView) {
            controls.start("visible");
        }
    }, [isInView, controls]);

    return (
        <div ref={ref} className={`relative overflow-hidden ${className}`}>
            {/* Curtain overlay */}
            <motion.div
                className="absolute inset-0 bg-primary z-10"
                initial={{ scaleX: 1 }}
                animate={controls}
                variants={{
                    visible: {
                        scaleX: 0,
                        transition: { duration: 1, delay, ease: [0.25, 0.1, 0.25, 1] },
                    },
                }}
                style={{ originX: 0 }}
            />

            {/* Image */}
            <motion.img
                src={src}
                alt={alt}
                className="w-full h-full object-cover"
                initial={{ scale: 1.3 }}
                animate={controls}
                variants={{
                    visible: {
                        scale: 1,
                        transition: { duration: 1.2, delay: delay + 0.1, ease: [0.25, 0.1, 0.25, 1] },
                    },
                }}
            />
        </div>
    );
};

export default RevealImage;
