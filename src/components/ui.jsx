import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';

/* ---------------- icons ---------------- */

const paths = {
  plane: (
    <>
      <path d="M10.5 2.2c.9 1.7 1.4 3.4 1.4 5.1l5.6 2.9v1.9l-5.6-1.3v3.4l2 1.5v1.5L10.5 16l-3.4 1.2v-1.5l2-1.5v-3.4L3.5 12v-1.9l5.6-2.9c0-1.7.5-3.4 1.4-5.1z" />
    </>
  ),
  takeoff: (
    <>
      <path d="M3 17.5h14" strokeWidth="1.6" />
      <path d="M4.2 13.6l3.4 1.2 8.3-2.6c.9-.3 1.4-1.2 1.1-2-.3-.8-1.2-1.2-2-.9l-3.6 1.1-3.2-4-1.9.6 1.6 4.1-2.7.9-1.4-1.1-1.3.4.9 2.3z" />
    </>
  ),
  landing: (
    <>
      <path d="M3 17.5h14" strokeWidth="1.6" />
      <path d="M4.6 12.9l.9-2.3 1.3.4 1.4-1.1 2.7.9L9.3 6.7l1.9-.6 3.2 4 3.6-1.1c.8-.3 1.7.1 2 .9.3.8-.2 1.7-1.1 2l-8.3 2.6-3.4-1.2z" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4.5" width="14" height="12" rx="2.2" />
      <path d="M3 8.5h14M7 3v3M13 3v3" strokeWidth="1.5" />
    </>
  ),
  car: (
    <>
      <path d="M3.5 12.5l1.2-3.6A2 2 0 016.6 7.5h6.8a2 2 0 011.9 1.4l1.2 3.6" />
      <rect x="2.8" y="12.5" width="14.4" height="3.6" rx="1.4" />
      <circle cx="6" cy="16.8" r="1.2" />
      <circle cx="14" cy="16.8" r="1.2" />
    </>
  ),
  train: (
    <>
      <rect x="5" y="3" width="10" height="12" rx="3" />
      <path d="M5 9.5h10M8 15l-2 2.5M12 15l2 2.5" strokeWidth="1.5" />
      <circle cx="8" cy="11.8" r=".9" fill="currentColor" stroke="none" />
      <circle cx="12" cy="11.8" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  bag: (
    <>
      <rect x="4.5" y="6.5" width="11" height="11" rx="2.2" />
      <path d="M8 6.5V5a2 2 0 012-2 2 2 0 012 2v1.5M8 9v6M12 9v6" strokeWidth="1.4" />
    </>
  ),
  search: (
    <>
      <circle cx="9" cy="9" r="5.2" />
      <path d="M13 13l4 4" strokeWidth="1.7" />
    </>
  ),
  sun: (
    <>
      <circle cx="10" cy="10" r="3.4" />
      <path d="M10 2.4v1.8M10 15.8v1.8M2.4 10h1.8M15.8 10h1.8M4.6 4.6l1.3 1.3M14.1 14.1l1.3 1.3M15.4 4.6l-1.3 1.3M5.9 14.1l-1.3 1.3" strokeWidth="1.5" />
    </>
  ),
  moon: <path d="M15.6 12.4A6.2 6.2 0 017.6 4.4a6.2 6.2 0 108 8z" />,
  globe: (
    <>
      <circle cx="10" cy="10" r="7.2" />
      <path d="M2.8 10h14.4M10 2.8c2 2 3 4.5 3 7.2s-1 5.2-3 7.2c-2-2-3-4.5-3-7.2s1-5.2 3-7.2z" strokeWidth="1.3" />
    </>
  ),
  menu: <path d="M3 6h14M3 10h14M3 14h14" strokeWidth="1.7" />,
  close: <path d="M5 5l10 10M15 5L5 15" strokeWidth="1.7" />,
  chevron: <path d="M5 8l5 5 5-5" strokeWidth="1.7" />,
  arrow: <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" strokeWidth="1.7" />,
  check: <path d="M4.5 10.5l3.5 3.5 7-8" strokeWidth="1.9" />,
  info: (
    <>
      <circle cx="10" cy="10" r="7.2" />
      <path d="M10 9v4.4" strokeWidth="1.7" />
      <circle cx="10" cy="6.6" r=".95" fill="currentColor" stroke="none" />
    </>
  ),
  pin: (
    <>
      <path d="M10 17s5.5-4.6 5.5-8.4A5.5 5.5 0 004.5 8.6C4.5 12.4 10 17 10 17z" />
      <circle cx="10" cy="8.4" r="1.9" />
    </>
  ),
  clock: (
    <>
      <circle cx="10" cy="10" r="7.2" />
      <path d="M10 6v4.3l2.8 1.7" strokeWidth="1.6" />
    </>
  ),
  users: (
    <>
      <circle cx="7.6" cy="7.4" r="2.7" />
      <path d="M2.8 16.4c0-2.6 2.2-4.6 4.8-4.6s4.8 2 4.8 4.6" />
      <path d="M13.2 5.2a2.6 2.6 0 010 5M14 12.2c2 .4 3.4 2.1 3.4 4.2" strokeWidth="1.4" />
    </>
  ),
  wifi: <path d="M3 8.2a11 11 0 0114 0M5.6 11.2a7.3 7.3 0 018.8 0M8.2 14.2a3.4 3.4 0 013.6 0M10 17.2h.01" strokeWidth="1.6" />,
  coffee: (
    <>
      <path d="M4 7h9v4.4a4.4 4.4 0 01-4.4 4.4H8.4A4.4 4.4 0 014 11.4V7z" />
      <path d="M13 8.2h1.6a2.1 2.1 0 010 4.2H13M3.4 17.6h11" strokeWidth="1.4" />
    </>
  ),
  utensils: (
    <>
      <path d="M6.6 3v6.2a2 2 0 004 0V3M8.6 9.2V17" strokeWidth="1.5" />
      <path d="M13.4 3c1.6.8 2.2 2.2 2.2 4s-.8 2.6-2.2 3.2V17" strokeWidth="1.5" />
    </>
  ),
  shield: (
    <>
      <path d="M10 2.8l5.4 2v5c0 3.4-2.2 6-5.4 7.4-3.2-1.4-5.4-4-5.4-7.4v-5l5.4-2z" />
      <path d="M7.6 9.9l1.7 1.7 3.2-3.5" strokeWidth="1.5" />
    </>
  ),
  access: (
    <>
      <circle cx="10" cy="4.4" r="1.7" />
      <path d="M10 7v4.2h3.4l2.1 4.6M10 11.2H6.9L4.6 17M6.2 8.4h7.4" strokeWidth="1.5" />
    </>
  ),
  ticket: (
    <>
      <path d="M3.4 7.4A2.4 2.4 0 015.8 5h8.4a2.4 2.4 0 012.4 2.4v.8a1.8 1.8 0 000 3.6v.8A2.4 2.4 0 0114.2 15H5.8a2.4 2.4 0 01-2.4-2.4v-.8a1.8 1.8 0 000-3.6v-.8z" />
      <path d="M10 6.6v6.8" strokeWidth="1.2" strokeDasharray="1.6 1.6" />
    </>
  ),
  sparkle: <path d="M10 2.6l1.6 4.6 4.6 1.6-4.6 1.6L10 15l-1.6-4.6L3.8 8.8l4.6-1.6L10 2.6z" />,
  plus: <path d="M10 4.5v11M4.5 10h11" strokeWidth="1.7" />,
  map: (
    <>
      <path d="M3.4 6.2l4.2-2 4.8 2 4.2-2v11.6l-4.2 2-4.8-2-4.2 2V6.2z" />
      <path d="M7.6 4.2v11.6M12.4 6.2v11.6" strokeWidth="1.3" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="6.5" width="14" height="9.5" rx="2" />
      <path d="M7.4 6.5V5.2A1.7 1.7 0 019.1 3.5h1.8a1.7 1.7 0 011.7 1.7v1.3M3 10.6h14" strokeWidth="1.4" />
    </>
  ),
  news: (
    <>
      <rect x="3.2" y="4.6" width="13.6" height="11" rx="1.8" />
      <path d="M6 8h4.4M6 11h4.4M6 13.6h3M12.8 8h1.6M12.8 11h1.6M12.8 13.6h1.6" strokeWidth="1.3" />
    </>
  ),
  help: (
    <>
      <circle cx="10" cy="10" r="7.2" />
      <path d="M8 8.2a2.1 2.1 0 114 1.2c-.7.6-2 1-2 2.2" strokeWidth="1.5" />
      <circle cx="10" cy="14.2" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
};

export function Icon({ name, size = 20, className = '', strokeWidth = 1.5 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name] || paths.info}
    </svg>
  );
}

/* ---------------- motion ---------------- */

export function Reveal({ children, delay = 0, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setSeen(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${seen ? 'in' : ''} ${delay ? `d${delay}` : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function ScrollToTop() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);
  return null;
}

/* ---------------- layout helpers ---------------- */

export function Section({ id, children, tight = false, className = '' }) {
  return (
    <section id={id} className={`section ${tight ? 'section-tight' : ''} ${className}`.trim()}>
      <div className="container">{children}</div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead, action, center = false }) {
  return (
    <div className="section-head" style={center ? { justifyContent: 'center', textAlign: 'center', flexDirection: 'column', alignItems: 'center' } : undefined}>
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h2>{title}</h2>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHero({ eyebrow, title, lead, image, crumbs }) {
  return (
    <header className="page-hero">
      {image && (
        <div className="bg">
          <img src={image} alt="" />
        </div>
      )}
      <div className="container">
        {crumbs}
        {eyebrow && <div className="eyebrow" style={{ color: '#5fe3d0', marginTop: 18 }}>{eyebrow}</div>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </header>
  );
}

export function Crumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {items.map((it, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span className="sep">/</span>}
          {it.to ? <Link to={it.to}>{it.label}</Link> : <span>{it.label}</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}

export const statusMeta = {
  on_time: { cls: 'pill-ok', key: 'status.on_time' },
  boarding: { cls: 'pill-teal pill-boarding', key: 'status.boarding' },
  final_call: { cls: 'pill-amber', key: 'status.final_call' },
  gate_closed: { cls: 'pill-muted', key: 'status.gate_closed' },
  departed: { cls: 'pill-muted', key: 'status.departed' },
  landed: { cls: 'pill-teal', key: 'status.landed' },
  arrived: { cls: 'pill-ok', key: 'status.arrived' },
  delayed: { cls: 'pill-danger', key: 'status.delayed' },
  cancelled: { cls: 'pill-danger', key: 'status.cancelled' },
  baggage: { cls: 'pill-teal', key: 'status.baggage' },
};

export function StatusPill({ status }) {
  const { t } = useI18n();
  const meta = statusMeta[status] || statusMeta.on_time;
  return (
    <span className={`pill ${meta.cls}`}>
      <span className="dot" />
      {t(meta.key)}
    </span>
  );
}

export function Accordion({ items, defaultOpen = -1 }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div className={`acc-item ${isOpen ? 'open' : ''}`} key={i}>
            <button className="acc-btn" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
              <span>{item.q}</span>
              <span className="plus">
                <Icon name="plus" size={14} />
              </span>
            </button>
            {isOpen && <div className="acc-panel">{item.a}</div>}
          </div>
        );
      })}
    </div>
  );
}

export function Field({ label, children, className = '' }) {
  return (
    <div className={`field ${className}`}>
      {label && <label>{label}</label>}
      {children}
    </div>
  );
}

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch (e) {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }, [key, value]);
  return [value, setValue];
}
