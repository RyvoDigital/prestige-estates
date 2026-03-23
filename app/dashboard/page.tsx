'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';

/* ── Static demo data ─────────────────────────────────── */
const USER = { name: 'Manuel Vale', initials: 'MV', plan: 'Private Client' };

const SAVED = [
    { id: 'p1', tag: 'For Sale', title: 'Sky Residence — Av. da Liberdade', location: 'Lisboa, Portugal', price: '€ 4,200,000', beds: 4, baths: 4, sqm: 480, img: '/prop-1.png', liked: true },
    { id: 'p2', tag: 'For Sale', title: 'Cascais Cliff Estate', location: 'Cascais, Portugal', price: '€ 6,800,000', beds: 6, baths: 6, sqm: 920, img: '/prop-2.png', liked: false },
    { id: 'p3', tag: 'New Listing', title: 'Príncipe Real Heritage', location: 'Lisboa, Portugal', price: '€ 1,950,000', beds: 3, baths: 2, sqm: 220, img: '/prop-3.png', liked: true },
];

const ALERTS = [
    { id: 'a1', name: 'Lisboa Luxury', criteria: 'Lisboa · €2M+ · 3+ beds · Penthouse', freq: 'Daily', active: true },
    { id: 'a2', name: 'Cascais Coastal', criteria: 'Cascais · €4M+ · Villa · Sea view', freq: 'Instant', active: true },
    { id: 'a3', name: 'Algarve Villas', criteria: 'Algarve · €1M–€5M · Villa', freq: 'Weekly', active: false },
];

const ACTIVITY = [
    { icon: 'save', text: <>You saved <strong>Sky Residence — Av. da Liberdade</strong></>, time: '2 hours ago' },
    { icon: 'alert', text: <>New alert match: <strong>Cascais Cliff Estate</strong> fits your Cascais search</>, time: '5 hours ago' },
    { icon: 'view', text: <>You viewed <strong>Príncipe Real Heritage</strong></>, time: 'Yesterday' },
    { icon: 'like', text: <>You liked <strong>Príncipe Real Heritage</strong></>, time: 'Yesterday' },
    { icon: 'alert', text: <>Price drop: <strong>Estoril Manor</strong> reduced by €200,000</>, time: '3 days ago' },
];

const NAV_ITEMS = [
    { id: 'overview', label: 'Overview', icon: 'grid' },
    { id: 'saved', label: 'Saved Properties', icon: 'heart', badge: '3' },
    { id: 'alerts', label: 'Listing Alerts', icon: 'bell', badge: '2' },
    { id: 'searches', label: 'Saved Searches', icon: 'search' },
    { id: 'viewings', label: 'Viewings', icon: 'calendar' },
    { id: 'documents', label: 'Documents', icon: 'file' },
    { id: 'profile', label: 'Profile & Preferences', icon: 'user' },
];

function NavIcon({ id }: { id: string }): ReactNode {
    const icons: Record<string, ReactNode> = {
        grid: <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><rect x="1" y="1" width="5.5" height="5.5" rx="0.5" stroke="currentColor" strokeWidth="1" /><rect x="8.5" y="1" width="5.5" height="5.5" rx="0.5" stroke="currentColor" strokeWidth="1" /><rect x="1" y="8.5" width="5.5" height="5.5" rx="0.5" stroke="currentColor" strokeWidth="1" /><rect x="8.5" y="8.5" width="5.5" height="5.5" rx="0.5" stroke="currentColor" strokeWidth="1" /></svg>,
        heart: <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M7.5 13L2 7.5A3.5 3.5 0 017.5 3 3.5 3.5 0 0113 7.5L7.5 13z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" /></svg>,
        bell: <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M7.5 1.5a4 4 0 014 4v2.5l1 2H2.5l1-2V5.5a4 4 0 014-4z" stroke="currentColor" strokeWidth="1" /><path d="M6 12a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1" /></svg>,
        search: <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1" /><path d="M10.5 10.5l3 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" /></svg>,
        calendar: <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><rect x="1.5" y="3" width="12" height="11" rx="1" stroke="currentColor" strokeWidth="1" /><path d="M1.5 7h12M5 1.5V4M10 1.5V4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" /></svg>,
        file: <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M3 1.5h6l3 3v9H3v-12z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" /><path d="M9 1.5V4.5h3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" /></svg>,
        user: <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><circle cx="7.5" cy="5" r="3" stroke="currentColor" strokeWidth="1" /><path d="M1.5 14c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" /></svg>,
    };
    return icons[id] || null;
}

function ActivityIcon({ type }: { type: string }): ReactNode {
    const icons: Record<string, ReactNode> = {
        save: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 12L2 7.5A3.5 3.5 0 017 3a3.5 3.5 0 015 4.5L7 12z" stroke="currentColor" strokeWidth="1.2" /></svg>,
        alert: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1.5a4 4 0 014 4v2.5l1 2H2l1-2V5.5a4 4 0 014-4z" stroke="currentColor" strokeWidth="1.1" /><path d="M5.5 11.5a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.1" /></svg>,
        view: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1.1" /><path d="M1 7s2-4 6-4 6 4 6 4-2 4-6 4-6-4-6-4z" stroke="currentColor" strokeWidth="1.1" /></svg>,
        like: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 6h2v6H2V6zM4 6l3-4 .5 2.5H11a1 1 0 01.9 1.4L10.5 12H4V6z" stroke="currentColor" strokeWidth="1.1" /></svg>,
    };
    return icons[type] || icons['view'];
}

export default function DashboardPage() {
    const [activeNav, setActiveNav] = useState('overview');
    const [likedProps, setLikedProps] = useState<Set<string>>(
        new Set(SAVED.filter((p) => p.liked).map((p) => p.id))
    );
    const [savedProps, setSavedProps] = useState<Set<string>>(new Set(SAVED.map((p) => p.id)));
    const [alerts, setAlerts] = useState(ALERTS);

    const toggleSave = (id: string) => {
        setSavedProps((prev) => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    const toggleLike = (id: string) => {
        setLikedProps((prev) => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    const toggleAlert = (id: string) => {
        setAlerts((prev) =>
            prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a))
        );
    };

    const deleteAlert = (id: string) => {
        setAlerts((prev) => prev.filter((a) => a.id !== id));
    };

    return (
        <div className={styles.dashRoot}>

            {/* ── Sidebar ── */}
            <aside className={styles.sidebar}>
                <div className={styles.sidebarTop}>
                    <Link href="/" className={styles.sidebarLogo}>
                        <span className={styles.logoMark}>PE</span>
                        <span className={styles.logoText}>Prestige Estates</span>
                    </Link>
                    <div className={styles.userCard}>
                        <div className={styles.userAvatar}>{USER.initials}</div>
                        <div>
                            <div className={styles.userName}>{USER.name}</div>
                            <div className={styles.userPlan}>{USER.plan}</div>
                        </div>
                    </div>
                </div>

                <nav className={styles.sidebarNav} aria-label="Dashboard navigation">
                    <div className={styles.navSection}>
                        <p className={styles.navSectionLabel}>Main</p>
                        {NAV_ITEMS.slice(0, 4).map((item) => (
                            <button
                                key={item.id}
                                className={`${styles.navItem} ${activeNav === item.id ? styles.active : ''}`}
                                onClick={() => setActiveNav(item.id)}
                            >
                                <span className={styles.navIcon}><NavIcon id={item.icon} /></span>
                                {item.label}
                                {item.badge && <span className={styles.navBadge}>{item.badge}</span>}
                            </button>
                        ))}
                    </div>
                    <div className={styles.navSection}>
                        <p className={styles.navSectionLabel}>Account</p>
                        {NAV_ITEMS.slice(4).map((item) => (
                            <button
                                key={item.id}
                                className={`${styles.navItem} ${activeNav === item.id ? styles.active : ''}`}
                                onClick={() => setActiveNav(item.id)}
                            >
                                <span className={styles.navIcon}><NavIcon id={item.icon} /></span>
                                {item.label}
                            </button>
                        ))}
                    </div>
                </nav>

                <div className={styles.sidebarBottom}>
                    <button className={styles.signOutBtn}>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M5 12H2.5A1.5 1.5 0 011 10.5v-7A1.5 1.5 0 012.5 2H5M9.5 10l3-3-3-3M12.5 7H5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* ── Main ── */}
            <main className={styles.main}>
                {/* Top bar */}
                <div className={styles.topBar}>
                    <div>
                        <h1 className={styles.pageTitle}>Welcome back, Manuel</h1>
                        <p className={styles.pageSubtitle}>Your private real estate dashboard</p>
                    </div>
                    <div className={styles.topActions}>
                        <button className={styles.notifBtn} aria-label="Notifications">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M8 1.5a4 4 0 014 4v3l1 2H3l1-2v-3a4 4 0 014-4z" stroke="currentColor" strokeWidth="1.2" />
                                <path d="M6 13a2 2 0 004 0" stroke="currentColor" strokeWidth="1.2" />
                            </svg>
                            <span className={styles.notifDot} />
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div className={styles.statsRow}>
                    {[
                        { icon: 'heart', val: savedProps.size, label: 'Saved Properties' },
                        { icon: 'like', val: likedProps.size, label: 'Liked Properties' },
                        { icon: 'bell', val: alerts.filter((a) => a.active).length, label: 'Active Alerts' },
                        { icon: 'view', val: '12', label: 'Properties Viewed' },
                    ].map((s) => (
                        <div key={s.label} className={styles.statCard}>
                            <div className={styles.statIcon}>
                                <NavIcon id={s.icon === 'like' ? 'search' : s.icon === 'view' ? 'search' : s.icon} />
                            </div>
                            <div className={styles.statVal}>{s.val}</div>
                            <div className={styles.statLabel}>{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* Saved Properties */}
                <div>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Saved Properties</h2>
                        <button className={styles.sectionAction}>View all</button>
                    </div>
                    <div className={styles.savedGrid}>
                        {SAVED.map((p) => (
                            <article key={p.id} className={styles.propCard}>
                                <div className={styles.propImgWrap}>
                                    <Image src={p.img} alt={p.title} fill className={styles.propImg} sizes="(max-width: 900px) 100vw, 33vw" />
                                    <div className={styles.propImgOverlay} />
                                    <span className={styles.propTag}>{p.tag}</span>
                                    <div className={styles.propActions}>
                                        <button
                                            className={`${styles.propActionBtn} ${likedProps.has(p.id) ? styles.liked : ''}`}
                                            onClick={() => toggleLike(p.id)}
                                            aria-label={likedProps.has(p.id) ? 'Unlike' : 'Like'}
                                        >
                                            <svg width="12" height="12" viewBox="0 0 12 12" fill={likedProps.has(p.id) ? 'currentColor' : 'none'}>
                                                <path d="M6 10.5L1.5 6A3 3 0 016 2.5 3 3 0 0110.5 6L6 10.5z" stroke="currentColor" strokeWidth="1.1" />
                                            </svg>
                                        </button>
                                        <button
                                            className={`${styles.propActionBtn} ${!savedProps.has(p.id) ? styles.liked : ''}`}
                                            onClick={() => toggleSave(p.id)}
                                            aria-label={savedProps.has(p.id) ? 'Unsave' : 'Save'}
                                        >
                                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                                <path d="M2 2h8v10L6 9.5 2 12V2z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                                <div className={styles.propBody}>
                                    <h3 className={styles.propTitle}>{p.title}</h3>
                                    <p className={styles.propLocation}>{p.location}</p>
                                    <div className={styles.propMeta}>
                                        <span className={styles.propMetaItem}>{p.beds} beds</span>
                                        <span className={styles.propMetaItem}>{p.baths} baths</span>
                                        <span className={styles.propMetaItem}>{p.sqm}m²</span>
                                    </div>
                                    <div className={styles.propFooter}>
                                        <span className={styles.propPrice}>{p.price}</span>
                                        <Link href={`/properties/${p.id}`} className={styles.propViewBtn}>
                                            View
                                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                                <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Bottom grid */}
                <div className={styles.bottomGrid}>

                    {/* Alerts */}
                    <div>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Listing Alerts</h2>
                            <button className={styles.sectionAction}>Manage</button>
                        </div>
                        <div className={styles.alertsList}>
                            {alerts.map((a) => (
                                <div key={a.id} className={styles.alertItem}>
                                    <span className={`${styles.alertDot} ${!a.active ? styles.inactive : ''}`} />
                                    <div className={styles.alertBody}>
                                        <div className={styles.alertName}>{a.name}</div>
                                        <div className={styles.alertCriteria}>{a.criteria}</div>
                                    </div>
                                    <span className={styles.alertFreq}>{a.freq}</span>
                                    <button
                                        className={`${styles.alertToggle} ${a.active ? styles.on : ''}`}
                                        onClick={() => toggleAlert(a.id)}
                                        aria-pressed={a.active}
                                        aria-label={`Toggle ${a.name} alert`}
                                    />
                                    <button
                                        className={styles.alertDeleteBtn}
                                        onClick={() => deleteAlert(a.id)}
                                        aria-label={`Delete ${a.name} alert`}
                                    >
                                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                            <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                                        </svg>
                                    </button>
                                </div>
                            ))}
                        </div>
                        <button className={styles.newAlertBtn}>
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                            </svg>
                            Create New Alert
                        </button>
                    </div>

                    {/* Activity */}
                    <div>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Recent Activity</h2>
                            <button className={styles.sectionAction}>View all</button>
                        </div>
                        <div className={styles.activityFeed}>
                            {ACTIVITY.map((item, i) => (
                                <div key={i} className={styles.activityItem}>
                                    <div className={styles.activityIcon}>
                                        <ActivityIcon type={item.icon} />
                                    </div>
                                    <div className={styles.activityText}>
                                        <p className={styles.activityMain}>{item.text}</p>
                                        <span className={styles.activityTime}>{item.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}
