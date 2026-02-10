"use client";
import styles from "./projects.module.css";
import Link from "next/link";
import Image from "next/image";

import { motion } from "framer-motion";

const projects = [
    {
        id: 1,
        title: "Poke Helm",
        description: "An online store for 'Poke Helm' allowing customers to browse helmet models, view prices, make purchases, and view the store profile.",
        tech: ["Bootstrap 5", "jQuery", "OWL Carousel", "Font Awesome", "GitHub Pages"],
        link: "https://erlangga-aditya.github.io/pokehelm/",
        source: "https://github.com/Erlangga-Aditya/pokehelm",
        image: "/projects/poke-helm.png",
        year: "2024"
    },
    {
        id: 2,
        title: "Dicoding Story App",
        description: "A story sharing application synchronized with precise location data. Users can upload photos and stories with their current location. Built as a final project for Dicoding's Intermediate class.",
        tech: ["JavaScript", "REST API", "Web Components", "Location Services"],
        link: "https://erlangga-aditya.github.io/dicoding-story/",
        source: "https://github.com/Erlangga-Aditya/dicoding-story",
        image: "/projects/story-app.png",
        year: "2024"
    },
    {
        id: 3,
        title: "Notes App",
        description: "A comprehensive notes application featuring PWA support, location tagging with Leaflet, and secure data handling. Optimized for performance with advanced caching strategies.",
        tech: ["Bootstrap 5", "jQuery", "Leaflet", "PWA", "GitHub Pages"],
        link: "https://erlangga-aditya.github.io/notes-app/",
        source: "https://github.com/Erlangga-Aditya/notes-app",
        image: "/projects/notes-app.png",
        year: "2024"
    }
];

const certificates = [
    { id: 1, name: "Web Development", issuer: "Dicoding", year: "2024" },
    { id: 2, name: "React Expert", issuer: "Udemy", year: "2024" },
    { id: 3, name: "UI/UX Fundamentals", issuer: "Google", year: "2024" },
    { id: 4, name: "Figma Mastery", issuer: "DesignCourse", year: "2024" },
    { id: 5, name: "JavaScript Advanced", issuer: "FrontendMasters", year: "2024" },
    { id: 6, name: "Fullstack Laravel", issuer: "Laracasts", year: "2024" },
];

export default function Projects() {
    return (
        <div className={styles.container}>

            {/* Header */}
            <motion.div
                className={styles.header}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className={styles.title}>PROJECTS</h1>
            </motion.div>

            {/* Projects Grid */}
            <div className={styles.grid}>
                {projects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        className={styles.card}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        {/* Window Header */}
                        <div className={styles.cardHeader}>
                            <span>{project.title}.exe</span>
                            <div className={styles.cardControls}>
                                <div className={styles.controlBtn} />
                                <div className={styles.controlBtn} />
                                <div className={styles.controlBtn} style={{ background: '#fa8072' }} />
                            </div>
                        </div>

                        {/* Content Body */}
                        <div className={styles.cardBody}>
                            {/* Project Image */}
                            <div className={styles.cardImage}>
                                {project.image ? (
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        style={{ objectFit: 'fill' }}
                                    />
                                ) : (
                                    <div className={styles.placeholder}>
                                        <div style={{ textAlign: 'center' }}>
                                            <span style={{ fontSize: '2rem' }}>🖼️</span>
                                            <br />
                                            Running {project.title}...
                                        </div>
                                    </div>
                                )}
                            </div>

                            <p className={styles.cardDesc}>{project.description}</p>

                            <div className={styles.tags}>
                                {project.tech.map(t => (
                                    <span key={t} className={styles.tag}>{t}</span>
                                ))}
                            </div>

                            <div className="spacer" style={{ flex: 1 }}></div>

                            <div className={styles.cardFooter}>
                                <Link href={project.link} target="_blank" rel="noopener noreferrer" className={styles.actionBtn}>
                                    Run App
                                </Link>
                                <Link href={project.source} target="_blank" rel="noopener noreferrer" className={styles.actionBtn}>
                                    View Source
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Certificates Section */}
            <motion.div
                className={styles.certSection}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <div className={styles.certHeader}>
                    <span className={styles.certIcon}>🏆</span>
                    <h2 style={{ fontSize: '1.5rem', fontFamily: 'Arial Black' }}>CERTIFICATIONS_DATABASE</h2>
                </div>

                <div className={styles.certGrid}>
                    {certificates.map(cert => (
                        <motion.div
                            key={cert.id}
                            className={styles.certCard}
                            whileHover={{ scale: 1.05, rotate: 2 }}
                        >
                            <div style={{ borderBottom: '1px solid #ddd', width: '100%', paddingBottom: '10px', marginBottom: '10px', fontWeight: 'bold', fontSize: '1.2rem' }}>
                                CERTIFICATE
                            </div>

                            {/* Certificate Image Placeholder */}
                            <div style={{ width: '100%', height: '280px', position: 'relative', marginBottom: '10px', border: '1px dashed #bbb', backgroundColor: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={{ color: '#888', fontStyle: 'italic' }}>Image Placeholder</span>
                            </div>

                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '5px' }}>
                                <h4 style={{ margin: '10px 0', fontSize: '1rem', color: '#333' }}>{cert.name}</h4>
                            </div>
                            <div className={styles.certSeal}>🏅</div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Footer Return */}
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
                <Link href="/" style={{ textDecoration: 'underline', color: '#555', fontSize: '0.9rem' }}>
                    &lt; Return to Desktop
                </Link>
            </div>

        </div>
    );
}
