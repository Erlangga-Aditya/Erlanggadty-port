"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    return (
        <header className={styles.header}>
            <div className={styles.logo}>
                <Link href="/">Erlangga Aditya</Link>
            </div>

            <button
                className={styles.hamburger}
                onClick={toggleMenu}
                aria-label="Toggle menu"
                aria-expanded={isOpen}
            >
                <span className={styles.bar}></span>
                <span className={styles.bar}></span>
                <span className={styles.bar}></span>
            </button>

            <nav className={`${styles.nav} ${isOpen ? styles.active : ''}`}>
                <ul>
                    <li>
                        <Link href="/" onClick={closeMenu} style={pathname === "/" ? { textDecoration: "underline" } : {}}>
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link href="/projects" onClick={closeMenu} style={pathname === "/projects" ? { textDecoration: "underline" } : {}}>
                            Projects
                        </Link>
                    </li>
                    <li>
                        <Link href="/about" onClick={closeMenu} style={pathname === "/about" ? { textDecoration: "underline" } : {}}>
                            About
                        </Link>
                    </li>
                    <li>
                        <Link href="/contact" onClick={closeMenu} style={pathname === "/contact" ? { textDecoration: "underline" } : {}}>
                            Contact
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
