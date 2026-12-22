import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
import { Crumbs, Icon, PageHero, Reveal, Section, SectionHead } from '../components/ui.jsx';
import { terminals } from '../data/terminals.js';

export default function Terminals() {
  const { t, tx } = useI18n();

  return (
    <>
      <PageHero
        image="/img/t3.webp"
        eyebrow={t('nav.terminals')}
        title={t('terminals.title')}
        lead={t('terminals.lead')}
        crumbs={<Crumbs items={[{ label: t('nav.home'), to: '/' }, { label: t('terminals.title') }]} />}
      />

      <Section>
        <div style={{ display: 'grid', gap: 22 }}>
          {terminals.map((tm, i) => (
            <Reveal key={tm.id} delay={(i % 3) + 1}>
              <Link
                to={`/terminals/${tm.id}`}
                className="card"
                style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.1fr)', alignItems: 'stretch' }}
              >
                <div className="card-media" style={{ aspectRatio: 'auto', minHeight: 280 }}>
                  <img src={tm.image} alt={tx(tm.name)} loading="lazy" />
                </div>
                <div className="card-body" style={{ padding: 'clamp(22px, 3vw, 34px)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                    <span className="badge badge-teal">{tm.code}</span>
                    <span className="news-date">{tx(tm.tagline)}</span>
                  </div>
                  <h3 style={{ fontSize: 'clamp(22px, 2.4vw, 30px)', marginTop: 12 }}>{tx(tm.name)}</h3>
                  <p className="lead" style={{ marginTop: 12, fontSize: '0.98rem' }}>
                    {tx(tm.summary)}
                  </p>
                  <div className="card-meta" style={{ gap: 18 }}>
                    <span>
                      <strong>{tm.gates}</strong> {t('terminals.gates')}
                    </span>
                    <span className="dot-sep" />
                    <span>
                      <strong>{tm.airlines.length}</strong> {t('terminals.airlines')}
                    </span>
                    <span className="dot-sep" />
                    <span>{tx(tm.levels.departures)}</span>
                  </div>
                  <div className="chip-row" style={{ marginTop: 18 }}>
                    {tm.airlines.slice(0, 3).map((a, idx) => (
                      <span className="badge" key={a}>
                        {tx(tm.airlinesAr ? tm.airlinesAr[idx] : a)}
                      </span>
                    ))}
                    <span className="badge">+{tm.airlines.length - 3}</span>
                  </div>
                  <span className="link-arrow" style={{ marginTop: 22 }}>
                    {t('common.details')}
                    <Icon name="arrow" size={16} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tight>
        <SectionHead eyebrow={t('common.overview')} title={tx({ en: 'At a glance', ar: 'نظرة سريعة' })} />
        <div className="panel" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: 720 }}>
            <thead>
              <tr style={{ textAlign: 'start' }}>
                {[t('common.terminal'), t('terminals.gates'), t('terminals.airlines'), t('terminals.gettingThere'), t('common.details')].map((h) => (
                  <th
                    key={h}
                    style={{
                      textAlign: 'start',
                      padding: '12px 14px',
                      borderBottom: '1px solid var(--line-strong)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--muted-2)',
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {terminals.map((tm) => (
                <tr key={tm.id}>
                  <td style={{ padding: '14px', borderBottom: '1px solid var(--line)', fontWeight: 600 }}>
                    {tm.code} · {tx(tm.name)}
                  </td>
                  <td style={{ padding: '14px', borderBottom: '1px solid var(--line)' }}>{tm.gates}</td>
                  <td style={{ padding: '14px', borderBottom: '1px solid var(--line)' }}>{tm.airlines.length}</td>
                  <td style={{ padding: '14px', borderBottom: '1px solid var(--line)', color: 'var(--muted)' }}>
                    {tx(tm.transport[0])}
                  </td>
                  <td style={{ padding: '14px', borderBottom: '1px solid var(--line)' }}>
                    <Link to={`/terminals/${tm.id}`} className="link-arrow" style={{ fontSize: '0.85rem' }}>
                      {t('common.explore')}
                      <Icon name="arrow" size={14} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
