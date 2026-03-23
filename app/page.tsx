'use client';

import Navbar from '@/components/Navbar';
import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';

/* ── Static Data ─────────────────────────────────────────────────── */
const STATS = [
  { value: '€2.4B+', label: 'In Transactions' },
  { value: '320+', label: 'Prime Properties' },
  { value: '18', label: 'Years of Excellence' },
  { value: '97%', label: 'Client Satisfaction' },
];

const PROPERTIES = [
  {
    id: 'p1',
    tag: 'For Sale',
    label: 'Penthouse',
    title: 'Sky Residence — Av. da Liberdade',
    price: '€ 4,200,000',
    beds: 4, baths: 4, sqm: 480,
    img: '/prop-1.png',
  },
  {
    id: 'p2',
    tag: 'For Sale',
    label: 'Villa',
    title: 'Cascais Cliff Estate',
    price: '€ 6,800,000',
    beds: 6, baths: 6, sqm: 920,
    img: '/prop-2.png',
  },
  {
    id: 'p3',
    tag: 'New Listing',
    label: 'Apartment',
    title: 'Príncipe Real Heritage',
    price: '€ 1,950,000',
    beds: 3, baths: 2, sqm: 220,
    img: '/prop-3.png',
  },
];

const SERVICES = [
  {
    num: '01',
    title: 'Acquisition Advisory',
    desc: 'End-to-end guidance through the acquisition process — from identifying on-market and off-market opportunities to due diligence and negotiation.',
  },
  {
    num: '02',
    title: 'Portfolio Management',
    desc: 'Strategic oversight of your real estate portfolio, optimising returns while managing risk with bespoke asset management strategies.',
  },
  {
    num: '03',
    title: 'Discreet Off-Market',
    desc: 'Exclusive access to off-market properties unavailable to the public — curated for clients who value privacy as much as quality.',
  },
  {
    num: '04',
    title: 'Investment Structuring',
    desc: 'Tax-efficient structuring, legal coordination, and financing solutions tailored to high-value real estate transactions.',
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* ══════════════ HERO ══════════════ */}
      <section className={styles.hero} id="home" aria-labelledby="hero-heading">
        {/* Background video */}
        <video
          className={styles.heroBg}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        >
          <source src="/background/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Cinematic veil */}
        <div className={styles.heroVeil} aria-hidden="true" />

        {/* Grain texture */}
        <div className={styles.heroGrain} aria-hidden="true" />

        {/* Ornamental rule across top */}
        <div className={styles.heroTopRule} aria-hidden="true">
          <span className={styles.heroTopRuleText}>Lisboa, Portugal — Est. 2006</span>
        </div>

        {/* Coordinates (bottom-right) */}
        <div className={styles.heroCoords} aria-hidden="true">
          <span className={styles.heroCoordsLine}>38°42'52"N  9°08'34"W</span>
          <span className={styles.heroCoordsLine}>Lisbon · Porto · Algarve</span>
        </div>

        {/* Scroll indicator (bottom-left) */}
        <div className={styles.scrollIndicator} aria-hidden="true">
          <span className={styles.scrollLabel}>Scroll</span>
          <span className={styles.scrollLine} />
        </div>

        <div className={styles.heroContent}>
          {/* Eyebrow */}
          <p className={`label animate-fade-up ${styles.eyebrow}`}>
            <span className="gilt-line" />
            Luxury Real Estate
          </p>

          {/* Heading */}
          <h1 id="hero-heading" className={`display-hero animate-fade-up delay-1 ${styles.heroHeading}`}>
            <span className={styles.heroHeadingLine}>Where Exceptional</span>
            <span className={styles.heroHeadingLine}>
              <em className={styles.italic}>Living</em> Begins
            </span>
          </h1>

          {/* Sub */}
          <p className={`animate-fade-up delay-2 ${styles.heroSub}`}>
            Curated residences of uncompromising distinction.<br />
            Private advisory for those who demand the extraordinary.
          </p>

          {/* CTA Group */}
          <div className={`animate-fade-up delay-3 ${styles.heroCtas}`}>
            <a href="#properties" className="btn-primary">
              <span>Explore Properties</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#contact" className={`btn-ghost ${styles.heroGhostBtn}`}>
              <span>Private Consultation</span>
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════ STATS BAR ══════════════ */}
      <div className={styles.statsBar} aria-label="Key statistics">
        {STATS.map((s, i) => (
          <div key={s.label} className={styles.statItem}>
            <span className={styles.statValue}>{s.value}</span>
            <span className={styles.statLabel}>{s.label}</span>
            {i < STATS.length - 1 && <div className={styles.statDivider} aria-hidden="true" />}
          </div>
        ))}
      </div>

      {/* ══════════════ FEATURED PROPERTIES ══════════════ */}
      <section className={styles.properties} id="properties" aria-labelledby="properties-heading">
        <div className="container">
          <div className={styles.propHeader}>
            <div className={styles.propHeaderLeft}>
              <p className={`label ${styles.sectionEyebrow}`}>
                <span className="gilt-line" /> Curated Selection
              </p>
              <h2 id="properties-heading" className={`display-lg ${styles.sectionTitle}`}>
                Featured Properties
              </h2>
              <p className={styles.sectionDesc}>
                A selection of our most distinguished listings — each representing the pinnacle of its category.
              </p>
            </div>
            <a href="#" className="btn-ghost">View All Properties</a>
          </div>

          <div className={styles.propGrid} role="list">
            {PROPERTIES.map((p) => (
              <article key={p.id} className={styles.propCard} role="listitem">
                {/* Image */}
                <Link href={`/properties/${p.id}`} className={styles.propImgWrap}>
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    className={styles.propImg}
                    sizes="(max-width: 900px) 100vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />
                  <span className={styles.propTag}>{p.tag}</span>
                  <span className={styles.propLabel}>{p.label}</span>
                </Link>

                {/* Content */}
                <div className={styles.propContent}>
                  <h3 className={styles.propTitle}>{p.title}</h3>

                  <div className={styles.propMeta}>
                    <span className={styles.propMetaItem}>
                      <BedIcon /> {p.beds} Beds
                    </span>
                    <span className={styles.propMetaItem}>
                      <BathIcon /> {p.baths} Baths
                    </span>
                    <span className={styles.propMetaItem}>
                      <SqmIcon /> {p.sqm} m²
                    </span>
                  </div>

                  <div className={styles.propFooter}>
                    <span className={styles.propPrice}>{p.price}</span>
                    <Link href={`/properties/${p.id}`} className={styles.propCta} aria-label={`View ${p.title}`}>
                      View Details
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ SERVICES ══════════════ */}
      <section className={styles.services} id="services" aria-labelledby="services-heading">
        <div className="container">
          <div className={styles.servicesInner}>

            {/* Left sticky pane */}
            <div className={styles.servicesLeft}>
              <p className="label" style={{ color: 'rgba(176,141,87,0.6)' }}>
                <span className="gilt-line" /> What We Offer
              </p>
              <h2
                id="services-heading"
                className={`display-lg ${styles.sectionTitle} ${styles.sectionTitleLight}`}
              >
                A Full Suite of<br />
                <em className={styles.italic}>Advisory</em> Services
              </h2>
              <p className={styles.sectionDesc} style={{ color: 'rgba(176,141,87,0.45)' }}>
                From first contact to final handover — our team of trusted advisors guides you at every stage of the journey.
              </p>
              <a href="#contact" className="btn-gilt" style={{ marginTop: '40px' }}>
                <span>Talk to an Advisor</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            {/* Right service list */}
            <div className={styles.servicesRight}>
              {SERVICES.map((s) => (
                <div key={s.num} className={styles.serviceItem}>
                  <div className={styles.serviceNumWrap}>
                    <span className={styles.serviceNum}>{s.num}</span>
                    <span className={styles.serviceNumLine} />
                  </div>
                  <div className={styles.serviceBody}>
                    <h3 className={styles.serviceTitle}>{s.title}</h3>
                    <p className={styles.serviceDesc}>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════ ABOUT ══════════════ */}
      <section className={styles.about} id="about" aria-labelledby="about-heading">
        <div className="container">
          <div className={styles.aboutInner}>
            <div className={styles.aboutText}>
              <div className={styles.aboutTextInner}>
                <p className={`label ${styles.sectionEyebrow}`}>
                  <span className="gilt-line" /> Our Philosophy
                </p>
                <h2 id="about-heading" className={`display-lg ${styles.sectionTitle}`}>
                  Built on Trust,<br />
                  Defined by <em className={styles.italic}>Excellence</em>
                </h2>
                <p className={styles.aboutDesc}>
                  Since 2006, Prestige Estates has operated at the intersection of architectural mastery and financial acumen. We don't just sell properties — we match discerning clients with spaces that define their legacy.
                </p>
                <p className={styles.aboutDesc}>
                  With a discrete network spanning Lisbon, Porto, the Algarve, and international markets, our reach is as broad as our expertise is deep.
                </p>

                <div className={styles.aboutMetricRow}>
                  <div className={styles.aboutMetric}>
                    <span className={styles.aboutMetricVal}>€2.4B</span>
                    <span className={styles.aboutMetricLabel}>Portfolio Value</span>
                  </div>
                  <div className={styles.aboutMetric}>
                    <span className={styles.aboutMetricVal}>18</span>
                    <span className={styles.aboutMetricLabel}>Years Active</span>
                  </div>
                </div>

                <a href="#contact" className="btn-ghost">
                  <span>Our Story</span>
                </a>
              </div>
            </div>

            <div className={styles.aboutVisual} aria-hidden="true">
              <div className={styles.aboutImgCard}>
                <Image
                  src="/about-advisor.png"
                  alt="Our senior real estate advisor in a Lisbon penthouse"
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              </div>
              <div className={styles.aboutAccentCard}>
                <span className={styles.aboutAccentVal}>18</span>
                <span className={styles.aboutAccentLabel}>Years of Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ CTA STRIP ══════════════ */}
      <section className={styles.ctaStrip} id="contact" aria-labelledby="cta-heading">
        {/* Large decorative text */}
        <span className={styles.ctaDecorText} aria-hidden="true">PE</span>

        <div className="container">
          <div className={styles.ctaInner}>
            <div className={styles.ctaLeft}>
              <p className="label" style={{ color: 'rgba(176,141,87,0.6)' }}>
                <span className="gilt-line" /> Begin Your Journey
              </p>
              <h2
                id="cta-heading"
                className={`display-lg ${styles.ctaHeading}`}
                style={{ marginTop: '20px' }}
              >
                Ready to Find Your<br />
                <em className={styles.italic}>Next Residence?</em>
              </h2>
              <p className={styles.ctaSubtext} style={{ marginTop: '20px' }}>
                Our advisors are available for private, no-obligation consultations. Let us understand your vision — and find the space that realises it.
              </p>
            </div>

            <div className={styles.ctaRight}>
              <form className={styles.ctaForm} aria-label="Consultation request form" onSubmit={(e) => e.preventDefault()}>
                <div className={styles.ctaFormGroup}>
                  <input
                    type="text"
                    id="name-input"
                    placeholder="Full Name"
                    className={styles.ctaInput}
                    aria-label="Full name"
                    required
                  />
                  <input
                    type="email"
                    id="email-input"
                    placeholder="Email Address"
                    className={styles.ctaInput}
                    aria-label="Email address"
                    required
                  />
                </div>
                <textarea
                  id="message-input"
                  placeholder="Tell us about your requirements..."
                  className={`${styles.ctaInput} ${styles.ctaTextarea}`}
                  aria-label="Your requirements"
                  rows={4}
                />
                <button type="submit" className="btn-gilt" id="submit-consultation">
                  <span>Request Private Consultation</span>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ FOOTER ══════════════ */}
      <footer className={styles.footer} role="contentinfo">
        <div className="container">
          <div className={styles.footerInner}>
            {/* Brand */}
            <div className={styles.footerBrand}>
              <div className={styles.footerLogo}>
                <span className={styles.footerLogoMark}>PE</span>
                <span className={styles.footerLogoSep} />
                <span className={styles.footerLogoText}>Prestige Estates</span>
              </div>
              <p className={styles.footerTagline}>
                Curated residences of exceptional distinction, since 2006.
              </p>
            </div>

            {/* Links col */}
            <nav aria-label="Footer navigation — Properties" className={styles.footerNav}>
              <p className={styles.footerColTitle}>Properties</p>
              {['Residential', 'Commercial', 'Off-Market', 'New Developments', 'Investments'].map(l => (
                <a key={l} href="#" className={styles.footerLink}>{l}</a>
              ))}
            </nav>

            <nav aria-label="Footer navigation — Company" className={styles.footerNav}>
              <p className={styles.footerColTitle}>Company</p>
              {['About Us', 'Our Team', 'Press', 'Careers', 'Privacy Policy'].map(l => (
                <a key={l} href="#" className={styles.footerLink}>{l}</a>
              ))}
            </nav>

            {/* Contact */}
            <div>
              <p className={styles.footerColTitle}>Contact</p>
              <p className={styles.footerContact}>Av. da Liberdade 110,<br />1269-122 Lisboa</p>
              <a href="tel:+351210000000" className={styles.footerContact}>+351 210 000 000</a>
              <a href="mailto:hello@prestigeestates.pt" className={styles.footerContact}>hello@prestigeestates.pt</a>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <p className={styles.footerCopy}>© 2026 Prestige Estates. All rights reserved.</p>
            <span className={styles.footerGiltAccent}>Lisbon · Porto · Algarve</span>
          </div>
        </div>
      </footer>
    </>
  );
}

/* ── Icons ────────────────────────────────────────────────────────── */
function PropertyIcon() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden="true">
      <path d="M6 22L26 8l20 14" stroke="rgba(176,141,87,0.25)" strokeWidth="1.2" strokeLinecap="round" />
      <rect x="6" y="22" width="40" height="24" rx="1" stroke="rgba(176,141,87,0.2)" strokeWidth="1.2" />
      <rect x="20" y="32" width="12" height="14" rx="0.5" stroke="rgba(176,141,87,0.18)" strokeWidth="1.2" />
      <rect x="10" y="26" width="8" height="7" rx="0.5" fill="rgba(176,141,87,0.08)" />
      <rect x="34" y="26" width="8" height="7" rx="0.5" fill="rgba(176,141,87,0.08)" />
    </svg>
  );
}

function BedIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <rect x="1" y="6" width="12" height="6" rx="1" stroke="currentColor" strokeWidth="1.1" />
      <path d="M1 9V4a1 1 0 011-1h10a1 1 0 011 1v2" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <rect x="3" y="5" width="3" height="2" rx="0.5" fill="currentColor" opacity="0.4" />
    </svg>
  );
}

function BathIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2 8h10v1a3 3 0 01-10 0V8z" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M4 8V4a2 2 0 014 0" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

function SqmIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="11" height="11" rx="1" stroke="currentColor" strokeWidth="1.1" />
      <path d="M4 4h2M4 4v2" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M10 10H8M10 10V8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}
