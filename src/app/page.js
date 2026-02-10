"use client";

import styles from "./page.module.css";
import Link from "next/link";
import { motion } from "framer-motion";
import CrtMonitor from "@/components/CrtMonitor";
import TamagotchiPet from "@/components/Tamagotchi";

const Marquee = ({ text }) => {
  return (
    <div style={{ overflow: 'hidden', width: '100%', height: '100%', display: 'flex', alignItems: 'center' }}>
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        style={{ display: 'flex', whiteSpace: 'nowrap', gap: '50px', padding: '0 20px' }}
      >
        <span className={styles.marqueeContent}>{text}</span>
        <span className={styles.marqueeContent}>{text}</span>
      </motion.div>
    </div>
  );
};

export default function Home() {
  return (
    <div className={styles.page}>

      <div className={styles.container}>

        {/* Row 1: Hero (8) + Bio (4) */}
        <motion.div
          className={`${styles.bentoCard} ${styles.heroSection}`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', zIndex: 2 }}>
            <h1 className={styles.titleMain}>
              ERLANGGA<br />ADITYA
            </h1>
            <p className={styles.subTitle}>FRONTEND WIZARD ✦ RETRO ENTHUSIAST</p>
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              <Link href="/projects" className={styles.retroButton}>
                ACCESS PROJECTS
              </Link>
              <Link href="/contact" className={styles.retroButton} style={{ background: '#ffa07a' }}>
                HIRE ME
              </Link>
            </div>
          </div>
          <div className={styles.monitorWrapper}>
            <motion.div
              style={{ width: '100%', maxWidth: '350px' }}
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <CrtMonitor />
            </motion.div>
          </div>
        </motion.div>

        {/* Bio Card - Mobile: span 12, Desktop: span 4 (defined in CSS) */}
        <motion.div
          className={`${styles.bentoCard} ${styles.bioCard}`}
          whileHover={{ scale: 1.02 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 style={{ borderBottom: '2px solid #fff', paddingBottom: '10px', marginBottom: '15px' }}>ABOUT_ME.TXT</h2>
          <p className={styles.bioText}>
            I craft high-performance digital experiences with a touch of nostalgia.
            Based in Indonesia, I specialize in building scalable web applications.
          </p>
          <Link href="/about" style={{ marginTop: 'auto', color: '#ff0', fontWeight: 'bold', alignSelf: 'flex-end', fontSize: '0.9rem' }}>
            READ FULL BIO &rarr;
          </Link>
        </motion.div>

        {/* Tamagotchi Pet - Desktop: span 4, Mobile: span 12 */}
        <motion.div
          className={`${styles.bentoCard}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          style={{ padding: 0, overflow: 'hidden', minHeight: '300px' }}
          id="tamagotchiCard"
        >
          <TamagotchiPet />
        </motion.div>

        {/* Row 2: Marquee (12) */}
        <div className={`${styles.bentoCard} ${styles.marqueeCard}`}>
          <Marquee text="AVAILABLE FOR NEW OPPORTUNITIES • REACT • LARAVEL • PYTHON • C++ • JAVASCRIPT • BOOTSTRAP • TAILWIND •" />
        </div>

        {/* Row 3: Stats (4) + Featured (4) + Socials (2+2) */}

        {/* Stats / Stack */}
        <motion.div
          className={`${styles.bentoCard} ${styles.statsCard}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 style={{ background: '#000', color: '#fff', padding: '5px', display: 'inline-block', fontSize: '0.9rem' }}>LATEST_STACK</h3>
          <ul style={{ listStyle: 'square', marginTop: '20px', fontSize: '1rem', lineHeight: '1.6', paddingLeft: '20px' }}>
            <li><strong>Next.js 14</strong> (App Router)</li>
            <li><strong>Framer Motion</strong> (Animation)</li>
            <li><strong>Tailwind CSS</strong> (Styling)</li>
            <li><strong>Three.js</strong> (3D Web)</li>
          </ul>
        </motion.div>

        {/* Featured Project Link */}
        <Link href="/projects" className={styles.bentoCard} style={{
          background: '#ff4500',
          color: '#fff',
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '200px'
        }}
          id="featuredLink"
        >
          <motion.div whileHover={{ scale: 1.1 }} style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', lineHeight: '1', textShadow: '2px 2px 0 #000' }}>VIEW<br />PORTFOLIO</h2>
            <span style={{ fontSize: '3rem' }}>📂</span>
          </motion.div>
        </Link>

        {/* Social: GitHub (Span 6 on mobile, 2 on desktop) */}
        <a href="https://github.com/Erlangga-Aditya" target="_blank" className={styles.bentoCard} id="socialGithub" style={{ background: '#333', color: '#fff', textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: '2.5rem' }}>⌨️</span>
          <span style={{ marginTop: '10px', fontSize: '0.8rem', fontWeight: 'bold' }}>GITHUB</span>
        </a>

        {/* Social: LinkedIn */}
        <a href="https://www.linkedin.com/in/erlangga-aditya-124b27263/" target="_blank" className={styles.bentoCard} id="socialLinkedin" style={{ background: '#0077b5', color: '#fff', textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: '2.5rem' }}>💼</span>
          <span style={{ marginTop: '10px', fontSize: '0.8rem', fontWeight: 'bold' }}>LINKEDIN</span>
        </a>

      </div>

      {/* Inline Style Injection for specific grid spans that are hard to do with just CSS modules without many classes */}
      <style jsx global>{`
        @media (min-width: 768px) {
          #featuredLink { grid-column: span 4 !important; }
          #socialGithub { grid-column: span 2 !important; }
          #socialLinkedin { grid-column: span 2 !important; }
          #tamagotchiCard { grid-column: span 4 !important; }
        }
        @media (max-width: 767px) {
          #featuredLink { grid-column: span 12 !important; }
          #socialGithub { grid-column: span 6 !important; }
          #socialLinkedin { grid-column: span 6 !important; }
          #tamagotchiCard { grid-column: span 12 !important; }
        }
      `}</style>

    </div>
  );
}
