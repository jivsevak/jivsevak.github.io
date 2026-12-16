
/* ==========================================================================
   JIVSEVAK ECOSYSTEM - MASTER RESPONSIVE STYLESHEET (assets/css/main.css)
   Supports: Mobile-First Layout, 3-Language Switcher, Module Themes & Maps
   ========================================================================== */

:root {
    --primary: #1e3a8a;         /* Deep Royal Blue */
    --primary-dark: #172554;
    --secondary: #047857;       /* Seva & Nature Emerald Green */
    --accent: #d97706;          /* Warm Saffron / Gold */
    --danger: #dc2626;          /* Emergency Alert Red */
    --bg-light: #f8fafc;
    --surface: #ffffff;
    --text-main: #0f172a;
    --text-muted: #475569;
    --border-color: #e2e8f0;
    --shadow-sm: 0 2px 6px rgba(15, 23, 42, 0.06);
    --shadow-md: 0 8px 20px rgba(15, 23, 42, 0.09);
    --radius: 12px;
    --transition: all 0.25s ease;
}

/* Reset & Base Typography */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 16px;
}

body {
    font-family: 'Noto Sans Gujarati', 'Noto Sans Devanagari', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background-color: var(--bg-light);
    color: var(--text-main);
    line-height: 1.65;
    overflow-x: hidden;
}

img {
    max-width: 100%;
    height: auto;
    display: block;
}

a {
    color: var(--primary);
    text-decoration: none;
    transition: var(--transition);
}

/* ==========================================================================
   TOP NAVIGATION & 3-LANGUAGE SWITCHER
   ========================================================================== */
.navbar {
    background: linear-gradient(135deg, var(--primary-dark), var(--primary));
    color: #ffffff;
    padding: 0.75rem 1.25rem;
    position: sticky;
    top: 0;
    z-index: 1000;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.nav-container {
    max-width: 1220px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
}

.brand-box {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #ffffff;
    font-weight: 700;
    font-size: 1.2rem;
}

.brand-logo {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid #fbbf24;
    background: #fff;
}

/* Language Switcher Pills */
.lang-switcher {
    display: flex;
    align-items: center;
    background: rgba(255, 255, 255, 0.12);
    padding: 3px;
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.25);
}

.lang-btn {
    background: transparent;
    border: none;
    color: #e2e8f0;
    padding: 4px 10px;
    font-size: 0.8rem;
    font-weight: 600;
    border-radius: 16px;
    cursor: pointer;
    transition: var(--transition);
}

.lang-btn:hover {
    color: #ffffff;
}

.lang-btn.active {
    background: #fbbf24;
    color: #0f172a;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}

/* Mobile Menu Button */
.menu-toggle {
    display: none;
    background: rgba(255, 255, 255, 0.15);
    border: 1px solid rgba(255, 255, 255, 0.3);
    color: #ffffff;
    font-size: 1.35rem;
    padding: 4px 10px;
    border-radius: 8px;
    cursor: pointer;
}

.nav-links {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
}

.nav-links a {
    color: #f1f5f9;
    font-size: 0.88rem;
    font-weight: 600;
    padding: 6px 11px;
    border-radius: 8px;
}

.nav-links a:hover,
.nav-links a.active-page {
    background: rgba(255, 255, 255, 0.18);
    color: #ffffff;
}

.nav-links a.nav-cta {
    background: #fbbf24;
    color: #0f172a;
    font-weight: 700;
}

.nav-links a.nav-cta:hover {
    background: #f59e0b;
}

/* ==========================================================================
   MAIN CONTAINER & HERO SECTION
   ========================================================================== */
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1.5rem 1.25rem;
}

.hero {
    background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #065f46 100%);
    color: #ffffff;
    padding: 2.75rem 1.75rem;
    border-radius: 16px;
    text-align: center;
    margin-bottom: 1.75rem;
    box-shadow: var(--shadow-md);
    position: relative;
    overflow: hidden;
}

.hero-badge {
    display: inline-block;
    background: rgba(251, 191, 36, 0.2);
    border: 1px solid #fbbf24;
    color: #fde68a;
    padding: 4px 14px;
    border-radius: 20px;
    font-size: 0.82rem;
    font-weight: 600;
    margin-bottom: 0.85rem;
}

.hero h1 {
    font-size: 1.95rem;
    line-height: 1.3;
    margin-bottom: 0.85rem;
    font-weight: 700;
}

.hero p {
    max-width: 780px;
    margin: 0 auto 1.5rem;
    color: #e2e8f0;
    font-size: 1.02rem;
}

.hero-actions {
    display: flex;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
}

/* Sub-Page Compact Header */
.page-header {
    background: linear-gradient(135deg, var(--primary-dark), var(--primary));
    color: #ffffff;
    padding: 2rem 1.5rem;
    border-radius: 14px;
    margin-bottom: 1.75rem;
    box-shadow: var(--shadow-sm);
}

.breadcrumb {
    font-size: 0.82rem;
    color: #cbd5e1;
    margin-bottom: 0.5rem;
}

.breadcrumb a {
    color: #fbbf24;
}

.page-header h1 {
    font-size: 1.7rem;
    margin-bottom: 0.5rem;
}

.page-header p {
    color: #e2e8f0;
    font-size: 0.98rem;
}

/* ==========================================================================
   BUTTONS
   ========================================================================== */
.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 0.7rem 1.35rem;
    border-radius: 8px;
    font-weight: 600;
    font-size: 0.95rem;
    cursor: pointer;
    border: none;
    transition: var(--transition);
    text-align: center;
}

.btn-primary {
    background: var(--primary);
    color: #ffffff;
}

.btn-primary:hover {
    background: var(--primary-dark);
    transform: translateY(-2px);
}

.btn-gold {
    background: #fbbf24;
    color: #0f172a;
}

.btn-gold:hover {
    background: #f59e0b;
    transform: translateY(-2px);
}

.btn-green {
    background: var(--secondary);
    color: #ffffff;
}

.btn-green:hover {
    background: #065f46;
    transform: translateY(-2px);
}

.btn-outline {
    background: rgba(255, 255, 255, 0.12);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.4);
}

.btn-outline:hover {
    background: rgba(255, 255, 255, 0.25);
}

/* ==========================================================================
   STATS STRIP & UPCOMING EVENT BANNER
   ========================================================================== */
.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 1rem;
    margin-bottom: 1.75rem;
}

.stat-box {
    background: var(--surface);
    padding: 1.25rem;
    border-radius: var(--radius);
    text-align: center;
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-sm);
}

.stat-box h2 {
    color: var(--primary);
    font-size: 1.75rem;
    margin-bottom: 4px;
}

.stat-box p {
    color: var(--text-muted);
    font-size: 0.9rem;
    font-weight: 600;
}

.event-banner {
    background: linear-gradient(135deg, #1e293b, #0f172a);
    color: #ffffff;
    padding: 1.5rem;
    border-radius: var(--radius);
    border-left: 6px solid #fbbf24;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.25rem;
    flex-wrap: wrap;
    margin-bottom: 2rem;
    box-shadow: var(--shadow-md);
}

.event-badge {
    background: #dc2626;
    color: #ffffff;
    font-size: 0.78rem;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 6px;
    text-transform: uppercase;
}

/* ==========================================================================
   6 MODULAR WINGS GRID (COLOR-CODED CARDS)
   ========================================================================== */
.section-title {
    font-size: 1.45rem;
    color: var(--text-main);
    margin-bottom: 1.15rem;
    padding-left: 12px;
    border-left: 5px solid var(--accent);
}

.modules-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
    gap: 1.25rem;
    margin-bottom: 2.25rem;
}

.module-card {
    background: var(--surface);
    border-radius: var(--radius);
    padding: 1.45rem;
    border: 1px solid var(--border-color);
    border-top: 5px solid var(--primary);
    box-shadow: var(--shadow-sm);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1rem;
    transition: var(--transition);
}

.module-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-md);
}

/* Module Theme Accents */
.theme-seva { border-top-color: #059669; }
.theme-franchise { border-top-color: #d97706; }
.theme-ai { border-top-color: #2563eb; }
.theme-career { border-top-color: #7c3aed; }
.theme-cyber { border-top-color: #dc2626; }
.theme-directory { border-top-color: #0891b2; }

.module-tag {
    display: inline-block;
    font-size: 0.76rem;
    font-weight: 700;
    padding: 3px 9px;
    border-radius: 6px;
    background: #f1f5f9;
    color: var(--text-muted);
    margin-bottom: 8px;
}

.module-card h3 {
    font-size: 1.18rem;
    margin-bottom: 8px;
    color: var(--text-main);
}

.module-card p {
    font-size: 0.93rem;
    color: var(--text-muted);
}

/* ==========================================================================
   SPLIT SECTION, FORMS & GOOGLE MAPS EMBED
   ========================================================================== */
.split-section {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
}

.box-card {
    background: var(--surface);
    padding: 1.6rem;
    border-radius: var(--radius);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-sm);
}

.form-group {
    margin-bottom: 1rem;
}

.form-group label {
    display: block;
    font-size: 0.9rem;
    font-weight: 600;
    margin-bottom: 5px;
    color: var(--text-main);
}

.form-group input,
.form-group select,
.form-group textarea {
    width: 100%;
    padding: 0.68rem 0.85rem;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 0.95rem;
    font-family: inherit;
    background: #ffffff;
    transition: var(--transition);
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.12);
}

/* Anti-Spam Bot Honeypot (Strictly Hidden) */
.hp-field {
    position: absolute;
    left: -9999px;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;
}

/* Map Responsive Wrapper */
.map-wrapper {
    margin-top: 1rem;
    border-radius: 10px;
    overflow: hidden;
    border: 1px solid var(--border-color);
}

.map-wrapper iframe {
    width: 100%;
    height: 230px;
    border: 0;
    display: block;
}

/* FAQ Accordion */
.faq-item {
    border-bottom: 1px solid var(--border-color);
    padding: 0.9rem 0;
}

.faq-item:last-child {
    border-bottom: none;
}

.faq-item h4 {
    color: var(--primary);
    font-size: 1rem;
    margin-bottom: 5px;
}

.faq-item p {
    font-size: 0.92rem;
    color: var(--text-muted);
}

/* ==========================================================================
   FOOTER
   ========================================================================== */
footer {
    background: #0f172a;
    color: #cbd5e1;
    padding: 2rem 1.25rem;
    margin-top: 2.5rem;
    font-size: 0.9rem;
}

.footer-grid {
    max-width: 1200px;
    margin: 0 auto 1.25rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1.5rem;
}

.footer-grid h4 {
    color: #ffffff;
    margin-bottom: 0.65rem;
    font-size: 1.05rem;
}

.footer-links {
    list-style: none;
    line-height: 1.9;
}

.footer-links a {
    color: #94a3b8;
}

.footer-links a:hover {
    color: #fbbf24;
}

.footer-bottom {
    max-width: 1200px;
    margin: 0 auto;
    padding-top: 1rem;
    border-top: 1px solid #1e293b;
    text-align: center;
    font-size: 0.85rem;
    color: #94a3b8;
}

/* ==========================================================================
   MOBILE & TABLET RESPONSIVE QUERIES
   ========================================================================== */
@media (max-width: 920px) {
    .menu-toggle {
        display: inline-block;
    }

    .nav-links {
        display: none;
        width: 100%;
        flex-direction: column;
        align-items: stretch;
        background: rgba(15, 23, 42, 0.96);
        padding: 0.75rem;
        border-radius: 10px;
        margin-top: 8px;
    }

    .nav-links.open {
        display: flex;
    }

    .nav-links a {
        padding: 9px 12px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .hero h1 {
        font-size: 1.5rem;
    }

    .hero {
        padding: 2rem 1.2rem;
    }
}

@media (max-width: 480px) {
    .brand-box {
        font-size: 1.05rem;
    }

    .lang-btn {
        padding: 3px 8px;
        font-size: 0.75rem;
    }

    .split-section,
    .modules-grid {
        grid-template-columns: 1fr;
    }
}
