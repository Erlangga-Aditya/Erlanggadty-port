"use client";
import styles from "./about.module.css";
import Link from "next/link";
import { motion } from "framer-motion";

export default function About() {
    return (
        <div className={styles.container}>

            {/* --- Left Column: Character Profile --- */}
            <motion.div
                className={styles.profileCard}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <div className={styles.innerProfile}>
                    <div className={styles.avatar}>
                        <span>👨‍💻</span>
                        {/* You can replace this with an actual <Image /> later */}
                        <div style={{ position: 'absolute', bottom: '0', width: '100%', height: '5px', background: '#0f0', animation: 'scan 2s linear infinite' }}></div>
                    </div>

                    <h1 className={styles.nameTitle}>Erlangga</h1>
                    <span className={styles.jobTitle}>Frontend Developer.lvl25</span>

                    <div className={styles.statsGrid}>
                        <div className={styles.statItem}>
                            <span className={styles.statLabel}>STR (Code)</span>
                            <div style={{ width: '100%', background: '#eee', height: '6px', marginTop: '2px' }}>
                                <div style={{ width: '90%', background: '#f00', height: '100%' }}></div>
                            </div>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statLabel}>DEX (Design)</span>
                            <div style={{ width: '100%', background: '#eee', height: '6px', marginTop: '2px' }}>
                                <div style={{ width: '85%', background: '#0f0', height: '100%' }}></div>
                            </div>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statLabel}>INT (Logic)</span>
                            <div style={{ width: '100%', background: '#eee', height: '6px', marginTop: '2px' }}>
                                <div style={{ width: '88%', background: '#00f', height: '100%' }}></div>
                            </div>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statLabel}>CHA (Comm)</span>
                            <div style={{ width: '100%', background: '#eee', height: '6px', marginTop: '2px' }}>
                                <div style={{ width: '92%', background: '#ff0', height: '100%' }}></div>
                            </div>
                        </div>
                    </div>

                    <div style={{ marginTop: '20px', padding: '10px', background: '#000', color: '#0f0', fontFamily: 'monospace', fontSize: '0.8rem', textAlign: 'left' }}>
                        <p>&gt; Status: <span style={{ color: '#0f0' }}>Online</span></p>
                        <p>&gt; Mood: <span style={{ color: '#ff0' }}>Productive</span></p>
                        <p>&gt; Coffee: <span style={{ color: '#f00' }}>Critical</span></p>
                    </div>
                </div>
            </motion.div>

            {/* --- Right Column: The Dossier --- */}
            <motion.div
                className={styles.mainContent}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
            >

                {/* Section 1: Biography */}
                <div className={styles.sectionCard}>
                    <div className={styles.cardHeader}>README.MD</div>
                    <p className={styles.bioText}>
                        <strong>Hello World!</strong> I'm Erlangga Aditya, a passionate developer based in Indonesia.
                        I specialize in crafting digital experiences that are not only functional but also visually compelling.
                        <br /><br />
                        My journey started with simple HTML/CSS and has evolved into building complex applications with the modern React ecosystem.
                        I believe in clean code, pixel-perfect design, and the magic of retro computing.
                    </p>
                </div>

                {/* Section 2: Tech Stack */}
                <div className={styles.sectionCard} style={{ background: '#f0f0f0', borderColor: '#404040' }}>
                    <div className={styles.cardHeader} style={{ background: '#404040' }}>INVENTORY / SKILLS</div>
                    <div className={styles.techStack}>
                        {["JavaScript (ES6+)", "TypeScript", "React", "Next.js 14", "Tailwind CSS", "Framer Motion", "Node.js", "Git/GitHub", "Figma"].map(tech => (
                            <span key={tech} className={styles.techBadge}>{tech}</span>
                        ))}
                    </div>
                </div>

                {/* Section 3: Timeline / Changelog */}
                <div className={styles.sectionCard}>
                    <div className={styles.cardHeader} style={{ background: '#8b0000' }}>CHANGELOG / HISTORY</div>
                    <div className={styles.timeline}>
                        <div className={styles.timelineItem}>
                            <span className={styles.year}>2024 - Present</span>
                            <h4>Freelance & Open Source</h4>
                            <p style={{ fontSize: '0.9rem', color: '#555' }}>Focusing on building high-performance web apps and contributing to the community.</p>
                        </div>
                        <div className={styles.timelineItem}>
                            <span className={styles.year}>2023 - 2024</span>
                            <h4>Frontend Developer Intern</h4>
                            <p style={{ fontSize: '0.9rem', color: '#555' }}>Worked on enterprise dashboards and optimizing UI/UX workflows.</p>
                        </div>
                        <div className={styles.timelineItem}>
                            <span className={styles.year}>2022</span>
                            <h4>Initial Commit</h4>
                            <p style={{ fontSize: '0.9rem', color: '#555' }}>Started learning web development. "Hello World" was successfully deployed.</p>
                        </div>
                    </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                    <Link href="/contact" style={{ fontWeight: 'bold', textDecoration: 'underline', color: '#000080', fontSize: '1.2rem' }}>
                        Ready to collaborate? Send a ping &rarr;
                    </Link>
                </div>

            </motion.div>
        </div>
    );
}
