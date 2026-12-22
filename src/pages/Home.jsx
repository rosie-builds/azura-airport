import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useI18n, formatTime } from '../i18n.jsx';
import { Icon, Reveal, Section, SectionHead, StatusPill } from '../components/ui.jsx';
import { buildFlights } from '../data/flights.js';
import { terminals } from '../data/terminals.js';
import { shops } from '../data/shops.js';
import { lounges } from '../data/lounges.js';
import { news } from '../data/news.js';

export default function Home() {
  const { t, tx, locale, lang } = useI18n();

  const flights = useMemo(() => buildFlights(new Date()), []);
  const nextDepartures = useMemo(
    () => flights.filter((f) => f.type === 'departure' && f.minutes > -5).slice(0, 4),
    [flights]
  );
  const featuredShops = shops.filter((s) => s.featured).slice(0, 3);
  const topLounges = lounges.filter((l) => l.featured).slice(0, 2);
  const topNews = news.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-media">
          <img src="/img/hero-dusk.webp" alt="" fetchpriority="high" />
        </div>
        <div className="container hero-inner">
          <div>
            <span className="hero-eyebrow">
              <span className="live-dot" />
              {t('home.hero.eyebrow')}
            </span>
            <h1>
              <span className="line">
                <span>{t('home.hero.title1')}</span>
              </span>
              <span className="line">
                <span>
                  <em>{t('home.hero.title2')}</em>
                </span>
              </span>
            </h1>
            <p className="hero-lead">{t('home.hero.lead')}</p>
            <div className="hero-ctas">
              <Link to="/flights" className="btn btn-primary btn-lg">
                <Icon name="plane" size={18} />
                {t('home.hero.cta1')}
              </Link>
              <Link to="/parking" className="btn btn-on-image btn-lg">
                <Icon name="car" size={18} />
                {t('home.hero.cta2')}
              </Link>
            </div>
            <div className="hero-meta">
              <div>
                <strong>5</strong>
                <span>{t('home.stats.terminals')}</span>
              </div>
              <div>
                <strong>120</strong>
                <span>{t('home.stats.gates')}</span>
              </div>
              <div>
                <strong>62</strong>
                <span>{t('home.stats.airlines')}</span>
              </div>
              <div>
                <strong>80+</strong>
                <span>{t('home.stats.stores')}</span>
              </div>
            </div>
          </div>

          <div className="hero-board">
            <div className="hero-board-head">
              <h3>{t('home.hero.boardTitle')}</h3>
              <span className="live">
                <span className="live-dot" />
                {t('common.live')}
              </span>
            </div>
            {nextDepartures.map((f, i) => (
              <div className="hero-board-row" key={f.id} style={{ animationDelay: `${0.5 + i * 0.09}s` }}>
                <span className="hb-time">{formatTime(f.expected, locale)}</span>
                <span className="hb-main">
                  <span className="hb-city">{tx(f.city)}</span>
                  <span className="hb-sub">
                    {tx(f.airline)} · {f.number} · {t('common.gate')} {f.gate}
                  </span>
                </span>
                <span className={`hb-status pill ${f.status === 'delayed' ? 'pill-danger' : f.status === 'boarding' ? 'pill-teal' : 'pill-dark'}`}>
                  {t(`status.${f.status}`)}
                </span>
              </div>
            ))}
            <Link to="/flights" className="link-arrow" style={{ marginTop: 16, color: '#7ef0de' }}>
              {t('nav.flightStatus')}
              <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <div className="quick-actions">
        <div className="container">
          <div className="quick-grid">
            {[
              { to: '/flights', icon: 'plane', title: t('home.quick.flights'), sub: t('home.quick.flightsSub') },
              { to: '/parking', icon: 'car', title: t('home.quick.parking'), sub: t('home.quick.parkingSub') },
              { to: '/transport', icon: 'train', title: t('home.quick.transport'), sub: t('home.quick.transportSub') },
              { to: '/shops', icon: 'bag', title: t('home.quick.shops'), sub: t('home.quick.shopsSub') },
            ].map((q) => (
              <Link to={q.to} className="quick-card" key={q.to}>
                <span className="quick-icon">
                  <Icon name={q.icon} size={22} />
                </span>
                <span>
                  <span className="quick-title">{q.title}</span>
                  <span className="quick-sub" style={{ display: 'block' }}>
                    {q.sub}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Section>
        <SectionHead
          eyebrow={t('nav.terminals')}
          title={t('home.terminals.title')}
          lead={t('home.terminals.lead')}
          action={
            <Link to="/terminals" className="btn btn-ghost">
              {t('terminals.all')}
              <Icon name="arrow" size={16} />
            </Link>
          }
        />
        <div className="grid-3">
          {terminals.map((tm, i) => (
            <Reveal key={tm.id} delay={(i % 3) + 1}>
              <Link to={`/terminals/${tm.id}`} className="terminal-card">
                <img src={tm.image} alt={tx(tm.name)} loading="lazy" />
                <div className="terminal-card-inner">
                  <span className="t-code">
                    {tm.code} · {tx(tm.tagline)}
                  </span>
                  <h3>{tx(tm.name)}</h3>
                  <p>{tx(tm.summary)}</p>
                  <div className="t-tags">
                    <span className="t-tag">
                      {tm.gates} {t('terminals.gates')}
                    </span>
                    <span className="t-tag">{tx(tm.airlines[0])}</span>
                    <span className="t-tag">+{tm.airlines.length - 1}</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={2}>
            <Link
              to="/map"
              className="card"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 340, background: 'var(--navy)', color: '#fff', border: 'none' }}
            >
              <div style={{ padding: 26 }}>
                <span className="badge pill-teal" style={{ background: 'rgba(45,212,191,.16)', color: '#5fe3d0' }}>
                  {t('nav.map')}
                </span>
                <h3 style={{ fontSize: '1.5rem', marginTop: 18 }}>{t('home.map.title')}</h3>
                <p style={{ color: '#c3d0e2', marginTop: 10, fontSize: '0.92rem' }}>{t('home.map.lead')}</p>
              </div>
              <div style={{ padding: '0 26px 26px' }}>
                <span className="link-arrow" style={{ color: '#7ef0de' }}>
                  {t('home.map.cta')}
                  <Icon name="arrow" size={16} />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </Section>

      <div style={{ background: 'var(--surface)', borderBlock: '1px solid var(--line)' }}>
        <div className="container section-tight">
          <div className="stats-strip">
            {[
              { n: '5', l: t('home.stats.terminals') },
              { n: '120', l: t('home.stats.gates') },
              { n: '62', l: t('home.stats.airlines') },
              { n: '80+', l: t('home.stats.stores') },
            ].map((s) => (
              <div className="stat-cell" key={s.l}>
                <strong>{s.n}</strong>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Section>
        <SectionHead
          eyebrow={t('common.live')}
          title={t('home.board.title')}
          lead={t('home.board.lead')}
          action={
            <Link to="/flights" className="btn btn-ghost">
              {t('common.viewAll')}
              <Icon name="arrow" size={16} />
            </Link>
          }
        />
        <Reveal>
          <div className="board-shell">
            <div className="board-head">
              <span>{t('common.time')}</span>
              <span>{t('common.flight')}</span>
              <span>{t('common.to')}</span>
              <span>{t('common.gate')}</span>
              <span>{t('common.terminal')}</span>
              <span>{t('common.status')}</span>
            </div>
            <div>
              {nextDepartures.map((f) => (
                <Link
                  to="/flights"
                  key={f.id}
                  className="board-row"
                  style={{ gridTemplateColumns: '92px 1.6fr 1fr 90px 1fr 120px' }}
                >
                  <span className="board-time">{formatTime(f.expected, locale)}</span>
                  <span className="b-airline">
                    <span className="board-city">{tx(f.airline)}</span>
                    <small className="board-flight" style={{ display: 'block' }}>
                      {f.number} · {f.aircraft}
                    </small>
                  </span>
                  <span className="board-city b-city">
                    {tx(f.city)}
                    <small>{f.city.code}</small>
                  </span>
                  <span className="b-gate">{f.gate}</span>
                  <span className="b-terminal">{tx(terminals.find((x) => x.id === f.terminal)?.name || '')}</span>
                  <span className="b-status">
                    <StatusPill status={f.status} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      <Section>
        <SectionHead
          eyebrow={t('nav.shops')}
          title={t('home.shops.title')}
          lead={t('home.shops.lead')}
          action={
            <Link to="/shops" className="btn btn-ghost">
              {t('common.viewAll')}
              <Icon name="arrow" size={16} />
            </Link>
          }
        />
        <div className="grid-3">
          {featuredShops.map((s, i) => (
            <Reveal key={s.id} delay={i + 1}>
              <Link to={`/shops/${s.id}`} className="card" style={{ display: 'block' }}>
                <div className="card-media">
                  <img src={s.image} alt={tx(s.name)} loading="lazy" />
                  <span className="badge badge-teal badge-float">{tx(s.level)}</span>
                </div>
                <div className="card-body">
                  <div className="card-title">{tx(s.name)}</div>
                  <div className="card-sub">{tx(s.desc)}</div>
                  <div className="card-meta">
                    <span>
                      {t('common.terminal')} {s.terminal.toUpperCase().replace('T', '')}
                    </span>
                    <span className="dot-sep" />
                    <span>{s.hours}</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="feature-split">
          <Reveal className="media">
            <div className="media-round">
              <img src={topLounges[0].image} alt={tx(topLounges[0].name)} loading="lazy" />
            </div>
          </Reveal>
          <Reveal delay={1}>
            <div className="eyebrow">{t('nav.lounges')}</div>
            <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 42px)' }}>{t('home.lounges.title')}</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              {t('home.lounges.lead')}
            </p>
            <ul className="list-check">
              {topLounges.map((l) => (
                <li key={l.id}>
                  <span className="tick">
                    <Icon name="check" size={12} />
                  </span>
                  <span>
                    <strong>{tx(l.name)}</strong> · {t('common.terminal')} {l.terminal.replace('t', '')} ·{' '}
                    {tx(l.amenities[0])}
                  </span>
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: 12, marginTop: 26, flexWrap: 'wrap' }}>
              <Link to="/lounges" className="btn btn-dark">
                {t('nav.lounges')}
                <Icon name="arrow" size={16} />
              </Link>
              <Link to="/lounges" className="btn btn-ghost">
                {t('lounges.pass')} · ${topLounges[0].price}
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHead
          eyebrow={t('nav.newsroom')}
          title={t('home.news.title')}
          lead={t('home.news.lead')}
          action={
            <Link to="/newsroom" className="btn btn-ghost">
              {t('news.all')}
              <Icon name="arrow" size={16} />
            </Link>
          }
        />
        <div className="grid-3">
          {topNews.map((n, i) => (
            <Reveal key={n.slug} delay={i + 1}>
              <Link to={`/newsroom/${n.slug}`} className="card news-card" style={{ display: 'block' }}>
                <div className="card-media" style={{ aspectRatio: '16 / 10' }}>
                  <img src={n.image} alt="" loading="lazy" />
                </div>
                <div className="card-body">
                  <span className="news-date">
                    {new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(n.date))} ·{' '}
                    {tx(n.category)}
                  </span>
                  <div className="card-title" style={{ marginTop: 8 }}>
                    {tx(n.title)}
                  </div>
                  <p className="news-lead">{tx(n.dek)}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tight>
        <Reveal>
          <div className="cta-band">
            <img src="/img/aerial.webp" alt="" loading="lazy" />
            <div className="eyebrow" style={{ color: '#7ef0de' }}>
              {t('nav.plan')}
            </div>
            <h2>{t('home.access.title')}</h2>
            <p>{t('home.access.lead')}</p>
            <div style={{ display: 'flex', gap: 12, marginTop: 26, flexWrap: 'wrap' }}>
              <Link to="/accessibility" className="btn btn-primary">
                {t('home.access.cta')}
              </Link>
              <Link to="/plan" className="btn btn-on-image">
                {t('nav.plan')}
              </Link>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
