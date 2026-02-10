"use client";
import { motion, useDragControls } from "framer-motion";
import { useState, useRef } from "react";

export default function DraggableWindow({ title, children, initialPos = { x: 0, y: 0 }, style, onClose }) {
    const containerRef = useRef(null);

    return (
        <motion.div
            drag
            dragMomentum={false}
            initial={{ x: initialPos.x, y: initialPos.y, scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            style={{
                position: 'absolute',
                background: '#c0c0c0',
                border: '2px solid',
                borderTopColor: '#fff',
                borderLeftColor: '#fff',
                borderRightColor: '#404040',
                borderBottomColor: '#404040',
                boxShadow: '4px 4px 10px rgba(0,0,0,0.4)',
                minWidth: '300px',
                zIndex: 20, // Default z-index
                display: 'flex',
                flexDirection: 'column',
                ...style
            }}
            whileDrag={{ scale: 1.02, zIndex: 100, boxShadow: '8px 8px 20px rgba(0,0,0,0.5)' }}
            onTapStart={(e) => {
                // Simple z-index bring-to-front hack: handled by parent or just CSS :active
                e.target.style.zIndex = 50;
            }}
        >
            {/* Title Bar */}
            <div
                className="title-bar"
                style={{
                    background: 'linear-gradient(90deg, #000080 0%, #1084d0 100%)',
                    padding: '4px 6px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'grab',
                    userSelect: 'none'
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <div style={{ width: '12px', height: '12px', background: '#fff', borderRadius: '50%', border: '1px solid #000' }}></div>
                    <span style={{ color: '#fff', fontWeight: 'bold', fontSize: '13px', letterSpacing: '0.5px', fontFamily: 'var(--font-primary)' }}>{title}</span>
                </div>
                <div style={{ display: 'flex', gap: '2px' }}>
                    <button style={btnStyle}>_</button>
                    <button style={btnStyle}>□</button>
                    <button
                        onClick={onClose}
                        style={{ ...btnStyle, background: '#fa8072' }}
                    >x</button>
                </div>
            </div>

            {/* Content */}
            <div style={{ padding: '15px', flex: 1, overflow: 'auto' }}>
                {children}
            </div>
        </motion.div>
    );
}

const btnStyle = {
    width: '16px',
    height: '14px',
    fontSize: '10px',
    lineHeight: '10px',
    background: '#c0c0c0',
    border: '1px outset #fff',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold'
};
