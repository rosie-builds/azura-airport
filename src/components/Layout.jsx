import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
import { useTheme } from '../theme.jsx';
import { Icon } from './ui.jsx';

const tickerItems = [
  { en: 'Terminal 3 east concourse now open · gates C21–C26', ar: 'الممر الشرقي للصالة ٣ مفتوح الآن · البوابات C21–C26' },
  { en: 'Solar canopy live at car park P5', ar: 'المظلة الشمسية تعمل في الموقف P5' },
  { en: 'AZURA Express every 10 minutes to Central Station', ar: 'أزورا إكسبريس كل ١٠ دقائق إلى المحطة المركزية' },
  { en: 'Busiest security queues: 06:00–09:00 and 17:00–20:00', ar: 'أطول طوابير الأمن: ٠٦:٠٠–٠٩:٠٠ و١٧:٠٠–٢٠:٠٠' },
  { en: 'Sensory room open in Terminal 2 beside gate B7', ar: 'الغرفة الحسية مفتوحة في الصالة ٢ بجوار البوابة B7' },
];

function Ticker() {
  const { tx } = useI18n();
  const items = [...tickerItems, ...tickerItems];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {items.map((it, i) => (
          <span className="ticker-item" key={i}>
            <span className="live-dot" style={{ background: '#0e9f98' }} />
            {tx(it)}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Layout({ children }) {
  const { t, tx, lang, toggleLang, isAr } = useI18n();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const terminalLinks = [
    { to: '/terminals/t1', label: `${t('common.terminal')} 1 · ${isAr ? 'النور' : 'Al Noor'}` },
    { to: '/terminals/t2', label: `${t('common.terminal')} 2 · ${isAr ? 'مرجان' : 'Marjan'}` },
    { to: '/terminals/t3', label: `${t('common.terminal')} 3 · ${isAr ? 'الواحة' : 'Oasis'}` },
    { to: '/terminals/t4', label: `${t('common.terminal')} 4 · ${isAr ? 'سدرة' : 'Sidra'}` },
    { to: '/terminals/t5', label: `${t('common.terminal')} 5 · ${isAr ? 'نخلة' : 'Nakhla'}` },
  ];

  const moreLinks = [
    { to: '/map', label: t('nav.map'), icon: 'map' },
    { to: '/accessibility', label: t('nav.accessibility'), icon: 'access' },
    { to: '/security', label: t('nav.security'), icon: 'shield' },
    { to: '/newsroom', label: t('nav.newsroom'), icon: 'news' },
    { to: '/careers', label: t('nav.careers'), icon: 'briefcase' },
    { to: '/help', label: t('nav.help'), icon: 'help' },
  ];

  return (
    <>
      <a className="skip-link" href="#main">
        {t('nav.skip')}
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label={t('brand.full')}>
            <span className="brand-mark">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <path
                  d="M32 10c3.8 7.2 5.9 14 5.9 20.6L54 38.2v5.6l-15.2-3.6v8.7l5.5 4.2v4.2L32 49.9l-12.3 3.2v-4.2l5.5-4.2v-8.7L10 39.6v-5.6l16.1-7.6C26.1 24 28.2 17.2 32 10z"
                  fill="#2DD4BF"
                />
                <circle cx="32" cy="20.5" r="3.6" fill="#F4A93D" />
              </svg>
            </span>
            <span className="brand-text">
              <span className="brand-name">AZURA</span>
              <span className="brand-sub">{t('brand.tagline')}</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Primary">
            <div className="nav-item">
              <NavLink to="/flights" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                {t('nav.flights')}
              </NavLink>
            </div>
            <div className="nav-item">
              <NavLink to="/terminals" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                {t('nav.terminals')}
                <Icon name="chevron" size={14} className="chev" />
              </NavLink>
              <div className="dropdown">
                {terminalLinks.map((l) => (
                  <Link key={l.to} to={l.to}>
                    {l.label}
                  </Link>
                ))}
                <Link to="/terminals" style={{ fontWeight: 600, color: 'var(--teal-strong)' }}>
                  {t('terminals.all')}
                </Link>
              </div>
            </div>
            <div className="nav-item">
              <NavLink to="/parking" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                {t('nav.parking')}
              </NavLink>
            </div>
            <div className="nav-item">
              <NavLink to="/shops" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                {t('nav.shops')}
              </NavLink>
            </div>
            <div className="nav-item">
              <NavLink to="/lounges" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                {t('nav.lounges')}
              </NavLink>
            </div>
            <div className="nav-item">
              <NavLink to="/transport" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                {t('nav.transport')}
              </NavLink>
            </div>
            <div className="nav-item">
              <span className="nav-link" tabIndex={0}>
                {t('nav.more')}
                <Icon name="chevron" size={14} className="chev" />
              </span>
              <div className="dropdown">
                {moreLinks.map((l) => (
                  <Link key={l.to} to={l.to}>
                    <span className="dd-icon">
                      <Icon name={l.icon} size={17} />
                    </span>
                    <span className="dd-title">{l.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          <div className="header-actions">
            <button className="icon-btn" onClick={toggle} aria-label={t('nav.theme')} title={t('nav.theme')}>
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
            </button>
            <button className="lang-btn" onClick={toggleLang} aria-label={t('nav.languageLabel')}>
              {t('nav.language')}
            </button>
            <Link to="/plan" className="btn btn-dark btn-sm">
              {t('nav.planShort')}
            </Link>
            <button className="icon-btn burger" onClick={() => setOpen((o) => !o)} aria-label={t('nav.menu')} aria-expanded={open}>
              <Icon name={open ? 'close' : 'menu'} size={20} />
            </button>
          </div>
        </div>
      </header>

      <Ticker />

      <div className={`mobile-panel ${open ? 'open' : ''}`}>
        <div className="mobile-group">
          <Link to="/flights">{t('nav.flights')}</Link>
        </div>
        <div className="mobile-group">
          <Link to="/terminals">{t('nav.terminals')}</Link>
          <div className="mobile-sub">
            {terminalLinks.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="mobile-group">
          <Link to="/parking">{t('nav.parking')}</Link>
        </div>
        <div className="mobile-group">
          <Link to="/shops">{t('nav.shops')}</Link>
        </div>
        <div className="mobile-group">
          <Link to="/lounges">{t('nav.lounges')}</Link>
        </div>
        <div className="mobile-group">
          <Link to="/transport">{t('nav.transport')}</Link>
        </div>
        <div className="mobile-group">
          <span>{t('nav.more')}</span>
          <div className="mobile-sub">
            {moreLinks.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="mobile-group">
          <Link to="/plan" style={{ color: 'var(--teal-strong)' }}>
            {t('nav.plan')}
          </Link>
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
          <button className="btn btn-ghost btn-sm" onClick={toggle}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} />
            {theme === 'dark' ? (isAr ? 'مظهر فاتح' : 'Light') : isAr ? 'مظهر داكن' : 'Dark'}
          </button>
          <button className="btn btn-ghost btn-sm" onClick={toggleLang}>
            <Icon name="globe" size={16} />
            {t('nav.language')}
          </button>
        </div>
      </div>

      <main id="main">{children}</main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link to="/" className="brand" style={{ color: 'inherit' }}>
                <span className="brand-mark" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    <path
                      d="M32 10c3.8 7.2 5.9 14 5.9 20.6L54 38.2v5.6l-15.2-3.6v8.7l5.5 4.2v4.2L32 49.9l-12.3 3.2v-4.2l5.5-4.2v-8.7L10 39.6v-5.6l16.1-7.6C26.1 24 28.2 17.2 32 10z"
                      fill="#2DD4BF"
                    />
                    <circle cx="32" cy="20.5" r="3.6" fill="#F4A93D" />
                  </svg>
                </span>
                <span className="brand-text">
                  <span className="brand-name">AZURA</span>
                  <span className="brand-sub" style={{ color: '#8ea1ba' }}>
                    {t('brand.tagline')}
                  </span>
                </span>
              </Link>
              <p>{t('footer.about')}</p>
              <div className="footer-actions">
                <button className="lang-btn" onClick={toggleLang}>
                  <Icon name="globe" size={14} style={{ marginInlineEnd: 6, verticalAlign: -2 }} />
                  {t('nav.language')}
                </button>
                <button className="lang-btn" onClick={toggle}>
                  <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={14} style={{ marginInlineEnd: 6, verticalAlign: -2 }} />
                  {theme === 'dark' ? (isAr ? 'فاتح' : 'Light') : isAr ? 'داكن' : 'Dark'}
                </button>
              </div>
            </div>

            <div className="footer-col">
              <h4>{t('footer.visit')}</h4>
              <Link to="/flights">{t('footer.flights')}</Link>
              <Link to="/terminals">{t('footer.terminals')}</Link>
              <Link to="/parking">{t('footer.parking')}</Link>
              <Link to="/map">{t('footer.map')}</Link>
              <Link to="/transport">{t('footer.transport')}</Link>
            </div>

            <div className="footer-col">
              <h4>{t('footer.services')}</h4>
              <Link to="/shops">{t('footer.shops')}</Link>
              <Link to="/lounges">{t('footer.lounges')}</Link>
              <Link to="/accessibility">{t('footer.access')}</Link>
              <Link to="/security">{t('footer.security')}</Link>
              <Link to="/help">{t('footer.help')}</Link>
            </div>

            <div className="footer-col">
              <h4>{t('footer.company')}</h4>
              <Link to="/newsroom">{t('footer.news')}</Link>
              <Link to="/careers">{t('footer.careers')}</Link>
              <Link to="/plan">{t('footer.plan')}</Link>
              <h4 style={{ marginTop: 24 }}>{t('footer.contactTitle')}</h4>
              <a href="tel:+00800000000">{t('footer.phone')}</a>
              <a href="mailto:hello@azura.example">{t('footer.email')}</a>
              <span style={{ display: 'block', fontSize: '0.8rem', color: '#7c8ea6', marginTop: 4 }}>{t('footer.contactNote')}</span>
            </div>
          </div>

          <p className="footer-note">{t('footer.built')}</p>

          <div className="footer-bottom">
            <span>© 2026 {t('footer.rights')}</span>
            <span>
              AZR · OAZR · {tx({ en: 'Demo site', ar: 'موقع تجريبي' })}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
