"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TamagotchiPet() {
    const [isNight, setIsNight] = useState(false);

    const toggleMode = () => {
        setIsNight(!isNight);
    };

    return (
        <div
            onClick={toggleMode}
            style={{
                width: '100%',
                height: '100%',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                fontFamily: "'Press Start 2P', cursive, sans-serif",
                userSelect: 'none'
            }}
        >

            {/* Dynamic Background */}
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                background: isNight ? '#2c3e50' : '#87CEEB',
                transition: 'background 0.8s ease',
                zIndex: 0
            }}>
                {/* Sun/Moon */}
                <motion.div
                    layout
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    style={{
                        position: 'absolute',
                        top: '20px',
                        right: '20px',
                        width: '60px', height: '60px',
                        borderRadius: '50%',
                        background: isNight ? '#f1c40f' : '#ffeb3b',
                        boxShadow: isNight ? '0 0 20px #f1c40f' : '0 0 40px #ffeb3b',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '2rem'
                    }}>
                    {isNight ? '🌙' : '☀️'}
                </motion.div>

                {/* Clouds / Stars */}
                <AnimatePresence>
                    {!isNight ? (
                        <>
                            <motion.div
                                key="cloud1"
                                animate={{ x: [0, 20, 0] }}
                                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                                style={{ position: 'absolute', top: '40px', left: '20px', fontSize: '3rem' }}
                            >
                                ☁️
                            </motion.div>
                        </>
                    ) : (
                        <>
                            <div style={{ position: 'absolute', top: '30px', left: '40px', fontSize: '1rem', color: '#fff' }}>✨</div>
                            <div style={{ position: 'absolute', top: '80px', left: '20px', fontSize: '0.8rem', color: '#fff' }}>✨</div>
                            <div style={{ position: 'absolute', top: '50px', right: '100px', fontSize: '1.2rem', color: '#fff' }}>✨</div>
                        </>
                    )}
                </AnimatePresence>

                {/* Floor */}
                <div style={{
                    position: 'absolute', bottom: 0, width: '100%', height: '30%',
                    background: isNight ? '#556B2F' : '#8FBC8F',
                    transition: 'background 0.8s ease',
                    borderTop: '4px solid rgba(0,0,0,0.1)'
                }}></div>
            </div>

            {/* Character */}
            <div style={{ zIndex: 1, position: 'relative', height: '100%', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', paddingBottom: '30px' }}>

                <AnimatePresence mode="wait">
                    {!isNight ? (
                        <motion.div
                            key="day"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                            style={{ fontSize: '6rem', textShadow: '0 4px 10px rgba(0,0,0,0.2)' }}
                        >
                            😺
                        </motion.div>
                    ) : (
                        <motion.div
                            key="night"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            style={{ fontSize: '6rem', position: 'relative', textShadow: '0 4px 10px rgba(0,0,0,0.2)' }}
                        >
                            🐱
                            <motion.div
                                animate={{ opacity: [0, 1, 0], y: -30, x: 30 }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                style={{ position: 'absolute', top: 0, right: -30, fontSize: '2.5rem', fontWeight: 'bold', color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}
                            >
                                Zzz
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* State Text */}
                <div style={{
                    marginTop: '20px',
                    background: 'rgba(0,0,0,0.6)',
                    color: '#fff',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    backdropFilter: 'blur(4px)',
                    fontWeight: 'bold',
                    letterSpacing: '1px'
                }}>
                    {isNight ? "SHHH... SLEEPING" : "CLICK TO SLEEP"}
                </div>

            </div>

        </div>
    );
}
