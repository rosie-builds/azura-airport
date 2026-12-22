import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
import { Crumbs, Icon, Reveal, Section, SectionHead } from '../components/ui.jsx';
import { terminals, terminalById } from '../data/terminals.js';
import { shops } from '../data/shops.js';
import { lounges } from '../data/lounges.js';

export default function TerminalDetail() {
  const { id } = useParams();
  const { t, tx } = useI18n();
  const tm = terminalById(id);

  if (!tm) return <Navigate to="/terminals" replace />;

  const terminalShops = shops.filter((s) => s.terminal === tm.id).slice(0, 3);
  const terminalLounges = lounges.filter((l) => l.terminal === tm.id);
  const others = terminals.filter((x) => x.id !== tm.id);

  return (
    <>
      <header className="page-hero" style={{ paddingBottom: 110 }}>
        <div className="bg">
          <img src={tm.image} alt="" />
        </div>
        <div className="container">
          <Crumbs
            items={[
              { label: t('nav.home'), to: '/' },
              { label: t('nav.terminals'), to: '/terminals' },
              { label: `${tm.code} · ${tx(tm.name)}` },
            ]}
          />
          <div className="eyebrow" style={{ color: '#5fe3d0', marginTop: 18 }}>
            {tm.code} · {tx(tm.tagline)}
          </div>
          <h1>
            {t('common.terminal')} {tm.code.replace('T', '')} · {tx(tm.name)}
          </h1>
          <p className="lead">{tx(tm.summary)}</p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 24 }}>
            <Link to="/flights" className="btn btn-primary">
              <Icon name="plane" size={16} />
              {t('terminals.flightsHere')}
            </Link>
            <Link to="/map" className="btn btn-on-image">
              <Icon name="map" size={16} />
              {t('nav.map')}
            </Link>
          </div>
        </div>
      </header>

      <div className="container" style={{ marginTop: -70, position: 'relative', zIndex: 2 }}>
        <div className="stats-strip" style={{ boxShadow: 'var(--shadow-md)' }}>
          <div className="stat-cell">
            <strong>{tm.gates}</strong>
            <span>{t('terminals.gates')}</span>
          </div>
          <div className="stat-cell">
            <strong>{tm.airlines.length}</strong>
            <span>{t('terminals.airlines')}</span>
          </div>
          <div className="stat-cell">
            <strong>{terminalShops.length + 4}</strong>
            <span>{tx({ en: 'Shops & cafés', ar: 'متاجر ومقاهي' })}</span>
          </div>
          <div className="stat-cell">
            <strong>{terminalLounges.length}</strong>
            <span>{t('nav.lounges')}</span>
          </div>
        </div>
      </div>

      <Section>
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <Reveal>
            <div className="panel">
              <div className="eyebrow">{t('terminals.level')}</div>
              <h3 style={{ fontSize: '1.3rem' }}>{t('common.overview')}</h3>
              <div className="info-row" style={{ marginTop: 16 }}>
                <span>{t('terminals.level')}</span>
                <strong style={{ maxWidth: '60%' }}>{tx(tm.levels.departures)}</strong>
              </div>
              <div className="info-row">
                <span>{t('terminals.arrivalsLevel')}</span>
                <strong style={{ maxWidth: '60%' }}>{tx(tm.levels.arrivals)}</strong>
              </div>
              <div className="info-row">
                <span>{t('terminals.gates')}</span>
                <strong>
                  {tm.code.replace('T', '') === '1' && 'A1–A28'}
                  {tm.code.replace('T', '') === '2' && 'B1–B24'}
                  {tm.code.replace('T', '') === '3' && 'C1–C34'}
                  {tm.code.replace('T', '') === '4' && 'D1–D18'}
                  {tm.code.replace('T', '') === '5' && 'E1–E16'}
                </strong>
              </div>

              <h4 style={{ marginTop: 26, fontSize: '1rem' }}>{t('terminals.walkTimes')}</h4>
              {tm.walk.map((w) => (
                <div className="info-row" key={w.en}>
                  <span>{tx(w)}</span>
                  <strong>{w.value}</strong>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="panel">
              <div className="eyebrow">{t('terminals.facilities')}</div>
              <h3 style={{ fontSize: '1.3rem' }}>{tx({ en: 'Inside the terminal', ar: 'داخل الصالة' })}</h3>
              <ul className="list-check" style={{ marginTop: 18 }}>
                {tm.facilities.map((f) => (
                  <li key={f.en}>
                    <span className="tick">
                      <Icon name="check" size={12} />
                    </span>
                    <span>{tx(f)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tight>
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div>
            <SectionHead eyebrow={t('terminals.airlines')} title={tx({ en: 'Who flies from here', ar: 'من يطير من هنا' })} />
            <div className="chip-row">
              {tm.airlines.map((a, i) => (
                <span className="chip" key={a}>
                  {tx(tm.airlinesAr ? tm.airlinesAr[i] : a)}
                </span>
              ))}
            </div>
          </div>
          <div>
            <SectionHead eyebrow={t('terminals.gettingThere')} title={tx({ en: 'Transport links', ar: 'روابط النقل' })} />
            <div className="panel-soft">
              {tm.transport.map((tr) => (
                <div className="info-row" key={tr.en}>
                  <span style={{ color: 'var(--ink-2)' }}>{tx(tr)}</span>
                </div>
              ))}
              <Link to="/transport" className="link-arrow" style={{ marginTop: 16 }}>
                {t('nav.transport')}
                <Icon name="arrow" size={15} />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {terminalShops.length > 0 && (
        <Section tight>
          <SectionHead
            eyebrow={t('nav.shops')}
            title={t('terminals.exploreShops')}
            action={
              <Link to="/shops" className="btn btn-ghost btn-sm">
                {t('common.viewAll')}
              </Link>
            }
          />
          <div className="grid-3">
            {terminalShops.map((s, i) => (
              <Reveal key={s.id} delay={i + 1}>
                <Link to={`/shops/${s.id}`} className="card" style={{ display: 'block' }}>
                  <div className="card-media">
                    <img src={s.image} alt={tx(s.name)} loading="lazy" />
                  </div>
                  <div className="card-body">
                    <div className="card-title">{tx(s.name)}</div>
                    <div className="card-sub">{tx(s.level)}</div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {terminalLounges.length > 0 && (
        <Section tight>
          <SectionHead eyebrow={t('nav.lounges')} title={t('terminals.exploreLounges')} />
          <div className="grid-2">
            {terminalLounges.map((l) => (
              <Reveal key={l.id}>
                <Link to="/lounges" className="card" style={{ display: 'grid', gridTemplateColumns: '160px 1fr' }}>
                  <div className="card-media" style={{ aspectRatio: 'auto' }}>
                    <img src={l.image} alt={tx(l.name)} loading="lazy" />
                  </div>
                  <div className="card-body">
                    <div className="card-title">{tx(l.name)}</div>
                    <div className="card-sub">{tx(l.hours)}</div>
                    <div className="card-meta">
                      <span className="pill pill-teal">
                        {t('lounges.pass')} ${l.price}
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <Section tight>
        <SectionHead eyebrow={t('nav.terminals')} title={t('terminals.all')} />
        <div className="grid-4">
          {others.map((o) => (
            <Link to={`/terminals/${o.id}`} className="card" key={o.id} style={{ display: 'block' }}>
              <div className="card-media" style={{ aspectRatio: '16 / 10' }}>
                <img src={o.image} alt={tx(o.name)} loading="lazy" />
              </div>
              <div className="card-body" style={{ padding: 18 }}>
                <div className="card-title" style={{ fontSize: '1rem' }}>
                  {o.code} · {tx(o.name)}
                </div>
                <div className="card-sub">{tx(o.tagline)}</div>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
