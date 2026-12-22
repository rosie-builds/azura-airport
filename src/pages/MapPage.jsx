import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
import { Crumbs, Icon, PageHero, Section, SectionHead } from '../components/ui.jsx';
import { mapZones, railLine, peopleMover } from '../data/mapZones.js';

const typeStyle = {
  terminal: { fill: 'rgba(14,159,152,0.16)', stroke: 'rgba(14,159,152,0.55)' },
  parking: { fill: 'rgba(217,139,35,0.16)', stroke: 'rgba(217,139,35,0.5)' },
  rail: { fill: 'rgba(90,120,220,0.18)', stroke: 'rgba(90,120,220,0.55)' },
  hotel: { fill: 'rgba(122,92,214,0.16)', stroke: 'rgba(122,92,214,0.5)' },
  service: { fill: 'rgba(130,140,160,0.16)', stroke: 'rgba(130,140,160,0.45)' },
  runway: { fill: 'rgba(130,140,160,0.22)', stroke: 'rgba(130,140,160,0.4)' },
};

export default function MapPage() {
  const { t, tx, isAr } = useI18n();
  const [selected, setSelected] = useState('t3');
  const zone = mapZones.find((z) => z.id === selected) || mapZones[0];

  const polyPoints = (pts) => pts.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <>
      <PageHero
        image="/img/news3.webp"
        eyebrow={t('nav.map')}
        title={t('map.title')}
        lead={t('map.lead')}
        crumbs={<Crumbs items={[{ label: t('nav.home'), to: '/' }, { label: t('map.title') }]} />}
      />

      <Section>
        <div className="map-wrap">
          <div className="map-canvas">
            <svg className="map-svg" viewBox="0 0 1000 620" role="img" aria-label={t('map.title')}>
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M40 0H0v40" fill="none" stroke="rgba(130,140,160,0.14)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="1000" height="620" fill="url(#grid)" rx="16" />

              {/* taxiway lines */}
              <path d="M60 96 H940" stroke="rgba(130,140,160,0.35)" strokeWidth="2" strokeDasharray="10 10" fill="none" />
              <path d="M120 96 V120 M340 96 V120 M598 96 V106 M870 96 V120 M580 410 V316" stroke="rgba(130,140,160,0.25)" strokeWidth="2" fill="none" />

              {/* rail */}
              <polyline
                points={polyPoints(railLine)}
                fill="none"
                stroke="rgba(90,120,220,0.65)"
                strokeWidth="4"
                strokeDasharray="2 8"
                strokeLinecap="round"
              />
              <polyline
                points={polyPoints(peopleMover)}
                fill="none"
                stroke="rgba(122,92,214,0.6)"
                strokeWidth="4"
                strokeDasharray="10 6"
                strokeLinecap="round"
              />

              {mapZones.map((z) => {
                const st = typeStyle[z.type] || typeStyle.service;
                const isSel = z.id === selected;
                return (
                  <g key={z.id} className="map-zone" onClick={() => setSelected(z.id)} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelected(z.id)}>
                    <rect
                      x={z.x}
                      y={z.y}
                      width={z.w}
                      height={z.h}
                      rx={z.rx || 12}
                      fill={st.fill}
                      stroke={isSel ? 'var(--teal)' : st.stroke}
                      strokeWidth={isSel ? 3 : 1.4}
                    />
                    <text
                      className="map-label"
                      x={z.x + z.w / 2}
                      y={z.y + z.h / 2 + (z.type === 'runway' ? 5 : -2)}
                      textAnchor="middle"
                    >
                      {tx(z.name).split('·')[0].trim()}
                    </text>
                    {z.type !== 'runway' && (
                      <text className="map-label sm" x={z.x + z.w / 2} y={z.y + z.h / 2 + 16} textAnchor="middle">
                        {tx(z.name).split('·')[1]?.trim() || ''}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* compass */}
              <g transform="translate(940 560)">
                <circle r="20" fill="none" stroke="rgba(130,140,160,0.4)" />
                <path d="M0 -12 L5 4 L0 1 L-5 4 Z" fill="var(--muted)" />
                <text className="map-label sm" x="0" y="20" textAnchor="middle">
                  N
                </text>
              </g>
            </svg>

            <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', marginTop: 14, paddingInline: 6 }}>
              {[
                { c: 'rgba(14,159,152,0.55)', l: isAr ? 'صالة' : 'Terminal' },
                { c: 'rgba(217,139,35,0.6)', l: isAr ? 'مواقف' : 'Parking' },
                { c: 'rgba(90,120,220,0.6)', l: isAr ? 'قطار' : 'Rail' },
                { c: 'rgba(122,92,214,0.6)', l: isAr ? 'فندق / قطار آلي' : 'Hotel / people mover' },
                { c: 'rgba(130,140,160,0.5)', l: isAr ? 'خدمات' : 'Services' },
              ].map((lg) => (
                <span key={lg.l} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: '0.8rem', color: 'var(--muted)' }}>
                  <span style={{ width: 12, height: 12, borderRadius: 4, background: lg.c }} />
                  {lg.l}
                </span>
              ))}
            </div>
          </div>

          <aside className="map-info">
            <div className="panel">
              <span className="badge badge-teal">{zone.type}</span>
              <h2 style={{ fontSize: '1.5rem', marginTop: 12 }}>{tx(zone.name)}</h2>
              <p className="muted" style={{ marginTop: 10 }}>
                {tx(zone.info.desc)}
              </p>
              <div style={{ marginTop: 18 }}>
                {zone.info.facts.map((f) => (
                  <div className="info-row" key={f.k.en}>
                    <span>{tx(f.k)}</span>
                    <strong>{tx(f.v)}</strong>
                  </div>
                ))}
              </div>
              <div style={{ display: 'grid', gap: 10, marginTop: 20 }}>
                {zone.id.startsWith('t') && zone.type === 'terminal' && (
                  <Link to={`/terminals/${zone.id}`} className="btn btn-dark btn-block">
                    {t('common.terminal')} {zone.id.replace('t', '')}
                    <Icon name="arrow" size={15} />
                  </Link>
                )}
                {zone.type === 'parking' && (
                  <Link to="/parking" className="btn btn-dark btn-block">
                    {t('nav.parking')}
                    <Icon name="arrow" size={15} />
                  </Link>
                )}
                {zone.type === 'rail' && (
                  <Link to="/transport" className="btn btn-dark btn-block">
                    {t('nav.transport')}
                    <Icon name="arrow" size={15} />
                  </Link>
                )}
                {zone.type === 'hotel' && (
                  <Link to="/transport" className="btn btn-ghost btn-block">
                    {t('transport.hotel')}
                  </Link>
                )}
              </div>
            </div>

            <div className="panel-soft" style={{ marginTop: 16 }}>
              <div className="eyebrow">{t('map.services')}</div>
              <div style={{ display: 'grid', gap: 4 }}>
                {mapZones.map((z) => (
                  <button
                    key={z.id}
                    onClick={() => setSelected(z.id)}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                      padding: '8px 10px',
                      borderRadius: 10,
                      textAlign: 'start',
                      background: z.id === selected ? 'var(--surface)' : 'transparent',
                      fontWeight: z.id === selected ? 600 : 400,
                      fontSize: '0.86rem',
                    }}
                  >
                    <span>{tx(z.name)}</span>
                    <span style={{ color: 'var(--muted-2)', fontSize: '0.72rem' }}>{z.type}</span>
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section tight>
        <SectionHead eyebrow={t('nav.plan')} title={tx({ en: 'Know the walk before you book', ar: 'اعرف المسافة قبل الحجز' })} lead={t('home.map.lead')} />
        <div className="grid-4">
          {mapZones
            .filter((z) => z.type === 'terminal')
            .map((z) => (
              <Link to={`/terminals/${z.id}`} className="panel-soft" key={z.id} style={{ display: 'block' }}>
                <strong style={{ display: 'block' }}>{tx(z.name)}</strong>
                <span className="small muted">{tx(z.info.facts[1]?.v || '')}</span>
                <span className="link-arrow" style={{ marginTop: 12, fontSize: '0.85rem' }}>
                  {t('common.details')}
                  <Icon name="arrow" size={14} />
                </span>
              </Link>
            ))}
        </div>
      </Section>
    </>
  );
}
