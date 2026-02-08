import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
    const [isPointer, setIsPointer] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 700 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX - 16);
            cursorY.set(e.clientY - 16);
        };

        const checkPointer = () => {
            const target = document.elementFromPoint(cursorX.get() + 16, cursorY.get() + 16);
            const isClickable = target?.closest('a, button, [role="button"], input, select, textarea, .cursor-pointer');
            setIsPointer(!!isClickable);
        };

        window.addEventListener("mousemove", moveCursor);
        window.addEventListener("mousemove", checkPointer);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            window.removeEventListener("mousemove", checkPointer);
        };
    }, [cursorX, cursorY]);

    return (
        <motion.div
            className="fixed inset-0 pointer-events-none z-[10000] mix-blend-difference"
            style={{
                left: cursorXSpring,
                top: cursorYSpring,
                position: "fixed",
            }}
        >
            <motion.div
                className="w-8 h-8 bg-white rounded-full"
                animate={{
                    scale: isPointer ? 2.5 : 1,
                    opacity: 1,
                }}
                transition={{ duration: 0.2 }}
            />
        </motion.div>
    );
};

export default CustomCursor;
