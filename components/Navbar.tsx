'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

const NAV_LINKS = [
    { label: 'Properties', href: '#properties' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState('');
    const lastScrollY = useRef(0);
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 40);
            setHidden(y > lastScrollY.current && y > 200);
            lastScrollY.current = y;
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <>
            <nav
                className={[
                    styles.nav,
                    scrolled ? styles.scrolled : '',
                    hidden ? styles.hidden : '',
                ].join(' ')}
                aria-label="Main navigation"
            >
                <div className={styles.inner}>
                    {/* Logo */}
                    <a href="#" className={styles.logo} aria-label="Prestige Estates Home">
                        <span className={styles.logoMark}>PE</span>
                        <span className={styles.logoSeparator} aria-hidden="true" />
                        <span className={styles.logoText}>Prestige Estates</span>
                    </a>

                    {/* Desktop links */}
                    <ul className={styles.links} role="list">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    className={[styles.link, activeLink === link.href ? styles.active : ''].join(' ')}
                                    onClick={() => setActiveLink(link.href)}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Dashboard icon */}
                    <Link href="/dashboard" className={styles.dashBtn} aria-label="My Dashboard">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                            <circle cx="9" cy="6" r="3" stroke="currentColor" strokeWidth="1.3" />
                            <path d="M2 16c0-3.9 3.1-7 7-7s7 3.1 7 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                        </svg>
                    </Link>

                    {/* CTA */}
                    <a href="#contact" className={styles.cta}>
                        <span>Book a Consultation</span>
                    </a>

                    {/* Mobile hamburger */}
                    <button
                        className={[styles.burger, menuOpen ? styles.open : ''].join(' ')}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={menuOpen}
                    >
                        <span /><span /><span />
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            <div className={[styles.mobileMenu, menuOpen ? styles.mobileOpen : ''].join(' ')}>
                {NAV_LINKS.map((link, i) => (
                    <a
                        key={link.href}
                        href={link.href}
                        className={styles.mobileLink}
                        style={{ animationDelay: `${i * 0.07 + 0.1}s` }}
                        onClick={() => setMenuOpen(false)}
                    >
                        {link.label}
                    </a>
                ))}
                <a href="#contact" className={styles.mobileCta} onClick={() => setMenuOpen(false)}>
                    Book a Consultation
                </a>
            </div>

            {/* Overlay */}
            {menuOpen && (
                <div
                    className={styles.overlay}
                    onClick={() => setMenuOpen(false)}
                    aria-hidden="true"
                />
            )}
        </>
    );
}
