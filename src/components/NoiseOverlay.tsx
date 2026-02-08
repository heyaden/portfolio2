import { useEffect, useState } from "react";

const NoiseOverlay = () => {
    const [opacity, setOpacity] = useState(0.05);

    return (
        <div
            className="fixed inset-0 pointer-events-none z-[9999] mix-blend-overlay"
            style={{ opacity }}
        >
            <svg
                className="w-full h-full opacity-100"
                xmlns="http://www.w3.org/2000/svg"
            >
                <filter id="noiseFilter">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.80"
                        numOctaves="3"
                        stitchTiles="stitch"
                    />
                </filter>
                <rect width="100%" height="100%" filter="url(#noiseFilter)" />
            </svg>
        </div>
    );
};

export default NoiseOverlay;
