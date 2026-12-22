import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
import { Icon, Section } from '../components/ui.jsx';

export default function NotFound() {
  const { t, tx } = useI18n();
  return (
    <Section>
      <div style={{ textAlign: 'center', padding: '60px 0', maxWidth: 560, margin: '0 auto' }}>
        <span className="badge badge-teal">404</span>
        <h1 style={{ fontSize: 'clamp(30px, 5vw, 52px)', marginTop: 18 }}>{t('notfound.title')}</h1>
        <p className="lead" style={{ marginTop: 14 }}>
          {t('notfound.lead')}
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 28, flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary">
            {t('notfound.home')}
          </Link>
          <Link to="/flights" className="btn btn-ghost">
            <Icon name="plane" size={16} />
            {t('nav.flightStatus')}
          </Link>
          <Link to="/map" className="btn btn-ghost">
            <Icon name="map" size={16} />
            {t('nav.map')}
          </Link>
        </div>
        <p className="small muted" style={{ marginTop: 26 }}>
          {tx({ en: 'AZR · OAZR', ar: 'AZR · OAZR' })}
        </p>
      </div>
    </Section>
  );
}
