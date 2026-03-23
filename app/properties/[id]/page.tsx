'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';

/* ── Static demo data ─────────────────────────────────── */
const PROPERTY = {
    id: 'p1',
    tag: 'For Sale',
    label: 'Penthouse',
    title: 'Sky Residence — Av. da Liberdade',
    location: 'Avenida da Liberdade, Lisboa, Portugal',
    price: '€ 4,200,000',
    beds: 4,
    baths: 4,
    sqm: 480,
    floor: 18,
    year: 2019,
    parking: 2,
    condition: 'Ready to move in',
    energyRating: 'A+',
    reference: 'PE-2024-0341',
    description: [
        'An extraordinary penthouse residence occupying the entire 18th floor of one of Lisbon\'s most prestigious addresses. Designed by Pritzker Prize–winning architect Eduardo Souto de Moura, this apartment represents the absolute pinnacle of luxury living in the Portuguese capital.',
        'Panoramic floor-to-ceiling glazing frames unobstructed views across the Tagus estuary, the 25 de Abril Bridge, and the Castle of São Jorge. A grand piano anchors the double-height reception room, while the chef\'s kitchen features bespoke Bulthaup cabinetry and Miele appliances throughout.',
        'Four generously proportioned suites each enjoy en-suite marble bathrooms and direct terrace access. The 180m² wraparound terrace, complete with heated plunge pool and outdoor dining, renders this residence entirely without peer.',
    ],
    amenities: [
        'Infinity rooftop plunge pool',
        '180m² wraparound terrace',
        'Bulthaup chef\'s kitchen',
        'Miele appliance suite',
        'Home automation (Crestron)',
        'Wine cellar & tasting room',
        'Private gym & sauna',
        '24h concierge & security',
        'Two underground parking bays',
        'Private storage room',
        'Elevator direct to unit',
        'Energy class A+',
    ],
    images: ['/prop-1.png', '/prop-2.png', '/prop-3.png'],
};

const AGENT = {
    initials: 'CR',
    name: 'Carolina Rodrigues',
    title: 'Senior Advisor — Lisboa',
    phone: '+351 912 000 001',
    email: 'c.rodrigues@prestigeestates.pt',
};

export default function PropertyDetailPage() {
    const [imgIndex, setImgIndex] = useState(0);
    const [saved, setSaved] = useState(false);
    const [liked, setLiked] = useState(false);
    const [alerted, setAlerted] = useState(false);

    return (
        <>
            {/* ── Gallery Hero ── */}
            <div className={styles.galleryWrap}>
                <Image
                    src={PROPERTY.images[imgIndex]}
                    alt={PROPERTY.title}
                    fill
                    className={styles.galleryMain}
                    priority
                    sizes="100vw"
                />
                <div className={styles.galleryVeil} />

                {/* Top-left: tags */}
                <div className={styles.galleryBadge}>
                    <span className={styles.galleryTag}>{PROPERTY.tag}</span>
                    <span className={styles.galleryLabel}>{PROPERTY.label}</span>
                </div>

                {/* Top-right: back */}
                <Link href="/" className={styles.backLink}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <path d="M12 7H2M6 3L2 7l4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Back to Listings
                </Link>

                {/* Bottom-centre: price */}
                <div className={styles.galleryPriceBadge}>
                    <div className={styles.galleryPrice}>{PROPERTY.price}</div>
                    <div className={styles.galleryPriceLabel}>Asking Price</div>
                </div>

                {/* Bottom-left: thumbnails */}
                <div className={styles.galleryThumbs}>
                    {PROPERTY.images.map((src, i) => (
                        <Image
                            key={i}
                            src={src}
                            alt={`View ${i + 1}`}
                            width={64}
                            height={48}
                            className={`${styles.galleryThumb} ${i === imgIndex ? styles.active : ''}`}
                            onClick={() => setImgIndex(i)}
                        />
                    ))}
                </div>

                {/* Bottom-right: nav arrows */}
                <div className={styles.galleryNav}>
                    <button
                        className={styles.galleryNavBtn}
                        onClick={() => setImgIndex((imgIndex - 1 + PROPERTY.images.length) % PROPERTY.images.length)}
                        aria-label="Previous image"
                    >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M11 8H5M8 5L5 8l3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <span className={styles.galleryCount}>{imgIndex + 1} / {PROPERTY.images.length}</span>
                    <button
                        className={styles.galleryNavBtn}
                        onClick={() => setImgIndex((imgIndex + 1) % PROPERTY.images.length)}
                        aria-label="Next image"
                    >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M5 8h6M8 5l3 3-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* ── Main Content ── */}
            <main className={styles.main}>
                <div className="container">
                    <div className={styles.layout}>

                        {/* ── LEFT ── */}
                        <div className={styles.left}>

                            {/* Title block */}
                            <div className={styles.titleRow}>
                                <div className={styles.eyebrow}>
                                    <span className="gilt-line" />
                                    <span className={styles.eyebrowType}>{PROPERTY.label} · {PROPERTY.tag}</span>
                                </div>
                                <h1 className={styles.title}>{PROPERTY.title}</h1>
                                <div className={styles.locationRow}>
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                                        <circle cx="7" cy="5.5" r="2.5" stroke="currentColor" strokeWidth="1.1" />
                                        <path d="M7 12.5C7 12.5 2 8.5 2 5.5a5 5 0 0110 0c0 3-5 7-5 7z" stroke="currentColor" strokeWidth="1.1" />
                                    </svg>
                                    {PROPERTY.location}
                                </div>
                            </div>

                            {/* Specs bar */}
                            <div className={styles.specsBar}>
                                {[
                                    { val: PROPERTY.beds, label: 'Bedrooms' },
                                    { val: PROPERTY.baths, label: 'Bathrooms' },
                                    { val: `${PROPERTY.sqm}m²`, label: 'Living Area' },
                                    { val: PROPERTY.floor, label: 'Floor' },
                                    { val: PROPERTY.parking, label: 'Parking' },
                                ].map((s) => (
                                    <div key={s.label} className={styles.specItem}>
                                        <span className={styles.specVal}>{s.val}</span>
                                        <span className={styles.specLabel}>{s.label}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Description */}
                            <div className={styles.section}>
                                <h2 className={styles.sectionTitle}>Property Description</h2>
                                {PROPERTY.description.map((p, i) => (
                                    <p key={i} className={styles.descP}>{p}</p>
                                ))}
                            </div>

                            {/* Amenities */}
                            <div className={styles.section}>
                                <h2 className={styles.sectionTitle}>Amenities &amp; Features</h2>
                                <div className={styles.amenityGrid}>
                                    {PROPERTY.amenities.map((a) => (
                                        <div key={a} className={styles.amenityItem}>
                                            <span className={styles.amenityDot} />
                                            {a}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Map */}
                            <div className={styles.section}>
                                <h2 className={styles.sectionTitle}>Location</h2>
                                <div className={styles.mapPlaceholder}>
                                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                                        <circle cx="16" cy="13" r="5" stroke="rgba(176,141,87,0.4)" strokeWidth="1.5" />
                                        <path d="M16 28C16 28 6 20 6 13a10 10 0 0120 0c0 7-10 15-10 15z" stroke="rgba(176,141,87,0.3)" strokeWidth="1.5" />
                                    </svg>
                                    <span className={styles.mapLabel}>Av. da Liberdade, 1250-096 Lisboa</span>
                                </div>
                            </div>
                        </div>

                        {/* ── RIGHT (sticky sidebar) ── */}
                        <aside className={styles.sidebar}>

                            {/* Save / Like / Alert bar */}
                            <div className={styles.actionBar}>
                                <button
                                    className={`${styles.actionBarBtn} ${saved ? styles.active : ''}`}
                                    onClick={() => setSaved(!saved)}
                                    aria-pressed={saved}
                                >
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill={saved ? 'currentColor' : 'none'}>
                                        <path d="M7 12L2 7.5A3.5 3.5 0 017 3a3.5 3.5 0 015 4.5L7 12z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    {saved ? 'Saved' : 'Save'}
                                </button>
                                <button
                                    className={`${styles.actionBarBtn} ${liked ? styles.active : ''}`}
                                    onClick={() => setLiked(!liked)}
                                    aria-pressed={liked}
                                >
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill={liked ? 'currentColor' : 'none'}>
                                        <path d="M2 6h2v6H2V6zM4 6l3-4 .5 2.5H11a1 1 0 01.9 1.4L10.5 12H4V6z" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    {liked ? 'Liked' : 'Like'}
                                </button>
                                <button
                                    className={`${styles.actionBarBtn} ${alerted ? styles.active : ''}`}
                                    onClick={() => setAlerted(!alerted)}
                                    aria-pressed={alerted}
                                >
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                        <path d="M7 1.5a4 4 0 014 4v2.5l1 2H2l1-2V5.5a4 4 0 014-4z" stroke="currentColor" strokeWidth="1.1" />
                                        <path d="M5.5 11.5a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.1" />
                                        {alerted && <circle cx="10.5" cy="2.5" r="2" fill="var(--gilt)" />}
                                    </svg>
                                    {alerted ? 'Alert On' : 'Alert'}
                                </button>
                            </div>

                            {/* Key details */}
                            <div className={styles.detailsList}>
                                <p className={styles.detailsTitle}>Property Details</p>
                                {[
                                    { k: 'Reference', v: PROPERTY.reference },
                                    { k: 'Type', v: PROPERTY.label },
                                    { k: 'Year Built', v: PROPERTY.year },
                                    { k: 'Condition', v: PROPERTY.condition },
                                    { k: 'Energy Rating', v: PROPERTY.energyRating },
                                    { k: 'Floor', v: `${PROPERTY.floor}th` },
                                    { k: 'Parking', v: `${PROPERTY.parking} spaces` },
                                ].map((d) => (
                                    <div key={d.k} className={styles.detailsRow}>
                                        <span className={styles.detailsKey}>{d.k}</span>
                                        <span className={styles.detailsVal}>{d.v}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Contact form */}
                            <div className={styles.contactCard}>
                                <h3 className={styles.contactCardTitle}>Request a Viewing</h3>
                                <p className={styles.contactCardSub}>Private appointments available 7 days a week</p>
                                <input
                                    type="text"
                                    placeholder="Your full name"
                                    className={styles.contactInput}
                                    aria-label="Full name"
                                />
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    className={styles.contactInput}
                                    aria-label="Email address"
                                />
                                <input
                                    type="tel"
                                    placeholder="Phone number"
                                    className={styles.contactInput}
                                    aria-label="Phone number"
                                />
                                <textarea
                                    placeholder="Preferred viewing dates or any questions…"
                                    className={`${styles.contactInput} ${styles.contactTextarea}`}
                                    aria-label="Message"
                                />
                                <button className={styles.contactBtn}>
                                    <span>Book Private Viewing</span>
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                                        <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                            </div>

                            {/* Agent card */}
                            <div className={styles.agentCard}>
                                <div className={styles.agentAvatar}>{AGENT.initials}</div>
                                <div className={styles.agentInfo}>
                                    <div className={styles.agentName}>{AGENT.name}</div>
                                    <div className={styles.agentTitle}>{AGENT.title}</div>
                                    <div className={styles.agentActions}>
                                        <a href={`tel:${AGENT.phone}`} className={styles.agentBtn}>
                                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                                <path d="M2 2a1 1 0 011-1h1.5l1 2.5L4 5a7 7 0 003 3l1.5-1.5L11 7.5V9a1 1 0 01-1 1C4 10 2 6 2 2z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            Call
                                        </a>
                                        <a href={`mailto:${AGENT.email}`} className={styles.agentBtn}>
                                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                                <rect x="1" y="2.5" width="10" height="7" rx="1" stroke="currentColor" strokeWidth="1" />
                                                <path d="M1 3.5l5 3.5 5-3.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                                            </svg>
                                            Email
                                        </a>
                                    </div>
                                </div>
                            </div>

                        </aside>
                    </div>
                </div>
            </main>
        </>
    );
}
