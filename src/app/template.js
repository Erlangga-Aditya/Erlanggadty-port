"use client";

import { motion } from "framer-motion";

export default function Template({ children }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ease: "easeOut", duration: 0.3 }}
            style={{ width: '100%', height: '100%' }} // Ensure it takes space
        >
            {children}
        </motion.div>
    );
}
