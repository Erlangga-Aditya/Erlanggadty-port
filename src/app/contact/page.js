"use client";
import styles from "./contact.module.css";
import { motion } from "framer-motion";

export default function Contact() {
    return (
        <div className={styles.container}>
            <motion.div
                className={styles.emailWindow}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.4 }}
            >
                {/* Step 1: Window Title Bar */}
                <div className={styles.titleBar}>
                    <div className={styles.titleText}>
                        <span style={{ fontSize: '1.2rem' }}>✉️</span>
                        <span>Compose: New Message</span>
                    </div>
                    <div className={styles.windowControls}>
                        <span className={styles.controlBtn}>_</span>
                        <span className={styles.controlBtn}>□</span>
                        <span className={styles.controlBtn} style={{ background: '#fa8072' }}>x</span>
                    </div>
                </div>

                {/* Step 2: Menu Bar */}
                <div className={styles.menuBar}>
                    <span className={styles.menuItem}>File</span>
                    <span className={styles.menuItem}>Edit</span>
                    <span className={styles.menuItem}>View</span>
                    <span className={styles.menuItem}>Insert</span>
                    <span className={styles.menuItem}>Format</span>
                    <span className={styles.menuItem}>Tools</span>
                    <span className={styles.menuItem}>Help</span>
                </div>

                {/* Step 3: Tool Bar - Send Button acts as Submit */}
                <form
                    action="https://formsubmit.co/eaditya313@gmail.com"
                    method="POST"
                    style={{ display: 'flex', flexDirection: 'column', flex: 1 }}
                >
                    {/* Honeypot for spam prevention */}
                    <input type="text" name="_honey" style={{ display: 'none' }} />
                    {/* Disable captcha for cleaner experience */}
                    <input type="hidden" name="_captcha" value="false" />
                    {/* Custom template */}
                    <input type="hidden" name="_template" value="table" />

                    {/* Toolbar */}
                    <div className={styles.toolBar}>
                        <button type="submit" className={styles.toolBtn}>
                            <span className={styles.toolIcon}>📤</span>
                            <span>Send</span>
                        </button>
                        <div className={styles.toolBtn}>
                            <span className={styles.toolIcon}>💾</span>
                            <span>Save Draft</span>
                        </div>
                        <div className={styles.toolBtn}>
                            <span className={styles.toolIcon}>📎</span>
                            <span>Attach</span>
                        </div>
                        <div style={{ width: '1px', background: '#999', margin: '0 5px' }}></div>
                        <div className={styles.toolBtn}>
                            <span className={styles.toolIcon}>✂️</span>
                            <span>Cut</span>
                        </div>
                        <div className={styles.toolBtn}>
                            <span className={styles.toolIcon}>📋</span>
                            <span>Copy</span>
                        </div>
                    </div>

                    {/* Form Area to Mimic Email Headers */}
                    <div className={styles.formArea}>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>To:</label>
                            <input
                                type="text"
                                className={styles.input}
                                value="eaditya313@gmail.com"
                                readOnly
                                style={{ background: '#f0f0f0', color: '#666', fontStyle: 'italic', cursor: 'not-allowed' }}
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>From:</label>
                            <input
                                type="email"
                                name="email"
                                className={styles.input}
                                placeholder="your.email@example.com"
                                required
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Subject:</label>
                            <input
                                type="text"
                                name="subject"
                                className={styles.input}
                                placeholder="Project Inquiry..."
                                required
                            />
                        </div>

                        {/* Message Body */}
                        <textarea
                            name="message"
                            className={styles.messageArea}
                            placeholder="Write your message here..."
                            required
                        ></textarea>
                    </div>

                    <div className={styles.statusBar}>
                        <span>Ready</span>
                        <span>INS</span>
                    </div>

                </form>
            </motion.div>
        </div>
    );
}
