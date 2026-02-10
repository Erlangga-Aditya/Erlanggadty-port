"use client";
import { motion } from "framer-motion";

export default function CrtMonitor() {
    return (
        <div style={{ position: 'relative', width: '100%', maxWidth: '400px', margin: '0 auto' }}>
            <svg viewBox="0 0 400 350" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Monitor Casing (Beige) */}
                <path d="M20 20 H380 V280 H20 V20 Z" fill="#d4d4d4" stroke="#f0f0f0" strokeWidth="2" />
                <path d="M20 280 H380 V300 H20 V280 Z" fill="#c0c0c0" stroke="#808080" strokeWidth="2" />

                {/* 3D Bevel/Highlight on Casing */}
                <path d="M20 20 L380 20 L370 30 H30 V270 L20 280 V20 Z" fill="white" fillOpacity="0.5" />
                <path d="M380 20 V280 L370 270 V30 H370 L380 20 Z" fill="#808080" />
                <path d="M20 280 L380 280 L370 270 H30 L20 280 Z" fill="#808080" />

                {/* Screen Bezel (Dark Grey) */}
                <rect x="40" y="40" width="320" height="230" rx="4" fill="#202020" stroke="#404040" />

                {/* The Screen Area (Mask for content) */}
                <mask id="screenMask">
                    <rect x="50" y="50" width="300" height="210" rx="10" fill="white" />
                </mask>

                {/* Screen Content Group (Clipped by mask) */}
                <g mask="url(#screenMask)">
                    {/* Sky */}
                    <rect x="50" y="50" width="300" height="210" fill="#4B9CD3" />

                    {/* Animated Clouds */}
                    <motion.g
                        animate={{ x: [0, 50, 0] }}
                        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                    >
                        <path d="M70 100 Q90 80 110 100 T150 100" stroke="white" strokeWidth="20" strokeLinecap="round" strokeOpacity="0.8" />
                        <path d="M200 80 Q220 60 240 80 T280 80" stroke="white" strokeWidth="15" strokeLinecap="round" strokeOpacity="0.7" />
                    </motion.g>

                    {/* Hills (Bliss Style) */}
                    <path d="M40 200 Q150 180 360 260 V270 H40 V200 Z" fill="#7CFC00" />
                    <path d="M-10 220 Q120 190 250 270 V270 H-10 V220 Z" fill="#228B22" />

                    {/* Scanlines Effect */}
                    <rect x="50" y="50" width="300" height="210" fill="url(#scanlines)" opacity="0.1" />
                    <rect x="50" y="50" width="300" height="210" fill="url(#glare)" opacity="0.3" style={{ mixBlendMode: 'overlay' }} />
                </g>

                {/* Inner Shadow overlay on screen for depth */}
                <rect x="50" y="50" width="300" height="210" rx="10" stroke="#000" strokeOpacity="0.5" strokeWidth="4" fill="none" />

                {/* Power Button & LED */}
                <circle cx="360" cy="290" r="6" fill="#404040" />
                <circle cx="360" cy="290" r="3" fill="#00FF00" filter="url(#glow)" />

                {/* Stand */}
                <path d="M140 300 H260 V320 H140 V300 Z" fill="#a0a0a0" />
                <path d="M120 320 H280 V340 H120 V320 Z" fill="#c0c0c0" stroke="#808080" strokeWidth="2" />

                {/* Definitions for Gradients/Patterns */}
                <defs>
                    <pattern id="scanlines" patternUnits="userSpaceOnUse" width="4" height="4">
                        <path d="M0 2 H4" stroke="black" strokeWidth="1" />
                    </pattern>
                    <linearGradient id="glare" x1="0" y1="0" x2="300" y2="210" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="white" stopOpacity="0.8" />
                        <stop offset="0.5" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>
            </svg>
        </div>
    );
}
