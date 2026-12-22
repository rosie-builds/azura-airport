import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
import { Accordion, Crumbs, Icon, PageHero, Section, SectionHead } from '../components/ui.jsx';
import { faqs } from '../data/faq.js';

export default function Help() {
  const { t, tx, isAr } = useI18n();

  return (
    <>
      <PageHero
        image="/img/t2.webp"
        eyebrow={t('nav.help')}
        title={t('help.title')}
        lead={t('help.lead')}
        crumbs={<Crumbs items={[{ label: t('nav.home'), to: '/' }, { label: t('help.title') }]} />}
      />

      <Section>
        <div className="grid-2" style={{ gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 0.65fr)', alignItems: 'start' }}>
          <div>
            <Accordion items={faqs.map((f) => ({ q: tx(f.q), a: <p>{tx(f.a)}</p> }))} defaultOpen={0} />
          </div>

          <aside style={{ position: 'sticky', top: 100 }}>
            <div className="panel">
              <div className="eyebrow">{t('help.still')}</div>
              <h3 style={{ fontSize: '1.18rem' }}>{t('help.stillLead')}</h3>
              <div style={{ marginTop: 18 }}>
                <a href="tel:+00800000000" className="panel-soft" style={{ display: 'flex', gap: 12, alignItems: 'center', padding: 14, marginBottom: 10 }}>
                  <span className="quick-icon" style={{ width: 34, height: 34, borderRadius: 10 }}>
                    <Icon name="help" size={16} />
                  </span>
                  <span>
                    <span className="small muted" style={{ display: 'block' }}>
                      {t('footer.contactTitle')}
                    </span>
                    <strong>{t('footer.phone')}</strong>
                  </span>
                </a>
                <a href="mailto:hello@azura.example" className="panel-soft" style={{ display: 'flex', gap: 12, alignItems: 'center', padding: 14 }}>
                  <span className="quick-icon" style={{ width: 34, height: 34, borderRadius: 10 }}>
                    <Icon name="news" size={16} />
                  </span>
                  <span>
                    <span className="small muted" style={{ display: 'block' }}>
                      {t('common.email')}
                    </span>
                    <strong>{t('footer.email')}</strong>
                  </span>
                </a>
              </div>
              <div style={{ display: 'grid', gap: 10, marginTop: 18 }}>
                <Link to="/accessibility" className="btn btn-ghost btn-block">
                  {t('nav.accessibility')}
                </Link>
                <Link to="/map" className="btn btn-ghost btn-block">
                  {t('nav.map')}
                </Link>
              </div>
            </div>

            <div className="panel-soft" style={{ marginTop: 16 }}>
              <div className="eyebrow">{isAr ? 'روابط سريعة' : 'Quick links'}</div>
              <div style={{ display: 'grid', gap: 8 }}>
                {[
                  { to: '/flights', label: t('nav.flights') },
                  { to: '/parking', label: t('nav.parking') },
                  { to: '/security', label: t('nav.security') },
                  { to: '/transport', label: t('nav.transport') },
                ].map((l) => (
                  <Link key={l.to} to={l.to} className="link-arrow" style={{ fontSize: '0.9rem' }}>
                    {l.label}
                    <Icon name="arrow" size={14} />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section tight>
        <SectionHead eyebrow={t('nav.newsroom')} title={tx({ en: 'Useful pages', ar: 'صفحات مفيدة' })} />
        <div className="grid-4">
          {[
            { to: '/terminals', label: t('nav.terminals'), icon: 'plane' },
            { to: '/shops', label: t('nav.shops'), icon: 'bag' },
            { to: '/careers', label: t('nav.careers'), icon: 'briefcase' },
            { to: '/newsroom', label: t('nav.newsroom'), icon: 'news' },
          ].map((l) => (
            <Link key={l.to} to={l.to} className="panel-soft" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <span className="quick-icon" style={{ width: 36, height: 36, borderRadius: 11 }}>
                <Icon name={l.icon} size={17} />
              </span>
              <strong style={{ fontSize: '0.94rem' }}>{l.label}</strong>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
