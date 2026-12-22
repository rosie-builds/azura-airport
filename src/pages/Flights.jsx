import React, { useEffect, useMemo, useState } from 'react';
import { useI18n, formatTime } from '../i18n.jsx';
import { Crumbs, Icon, PageHero, StatusPill } from '../components/ui.jsx';
import { buildFlights, airlineOptions } from '../data/flights.js';
import { terminals } from '../data/terminals.js';

export default function Flights() {
  const { t, tx, locale, isAr } = useI18n();
  const [now, setNow] = useState(() => new Date());
  const [tab, setTab] = useState('departure');
  const [query, setQuery] = useState('');
  const [airline, setAirline] = useState('all');
  const [terminal, setTerminal] = useState('all');
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(id);
  }, []);

  const flights = useMemo(() => buildFlights(now), [now]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return flights.filter((f) => {
      if (f.type !== tab) return false;
      if (airline !== 'all' && f.airlineCode !== airline) return false;
      if (terminal !== 'all' && f.terminal !== terminal) return false;
      if (!q) return true;
      const haystack = [
        f.number.toLowerCase(),
        f.city.en.toLowerCase(),
        f.city.ar,
        f.city.code.toLowerCase(),
        f.airline.en.toLowerCase(),
        f.airline.ar,
      ].join(' ');
      return haystack.includes(q);
    });
  }, [flights, tab, airline, terminal, query]);

  const nextUp = filtered.find((f) => f.minutes > -5) || filtered[0];

  return (
    <>
      <PageHero
        image="/img/hero-dusk.webp"
        eyebrow={t('common.live')}
        title={t('flights.title')}
        lead={t('flights.lead')}
        crumbs={<Crumbs items={[{ label: t('nav.home'), to: '/' }, { label: t('flights.title') }]} />}
      />

      <div className="container" style={{ marginTop: -28, position: 'relative', zIndex: 3 }}>
        <div className="panel" style={{ display: 'flex', gap: 26, flexWrap: 'wrap', alignItems: 'center', padding: '18px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="quick-icon" style={{ width: 38, height: 38, borderRadius: 12 }}>
              <Icon name="plane" size={18} />
            </span>
            <div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted-2)' }}>
                {isAr ? 'الرحلة القادمة' : 'Next flight'}
              </div>
              <div style={{ fontWeight: 600 }}>
                {nextUp ? `${nextUp.number} · ${tx(nextUp.city)}` : '—'}
              </div>
            </div>
          </div>
          <div className="divider" style={{ width: 1, height: 38, background: 'var(--line)' }} />
          <div>
            <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted-2)' }}>
              {t('common.updated')}
            </div>
            <div style={{ fontWeight: 600 }}>
              {formatTime(now, locale)} · {t('common.live')}
            </div>
          </div>
          <div style={{ marginInlineStart: 'auto', display: 'flex', gap: 8 }}>
            <span className="pill pill-ok">
              <span className="dot" />
              {flights.filter((f) => f.status === 'on_time').length} {t('status.on_time')}
            </span>
            <span className="pill pill-danger">
              <span className="dot" />
              {flights.filter((f) => f.status === 'delayed').length} {t('status.delayed')}
            </span>
          </div>
        </div>
      </div>

      <section className="section-tight">
        <div className="container">
          <div className="board-shell">
            <div className="board-toolbar">
              <div className="tabs" role="tablist">
                <button className={`tab ${tab === 'departure' ? 'active' : ''}`} onClick={() => setTab('departure')} role="tab" aria-selected={tab === 'departure'}>
                  <Icon name="takeoff" size={15} style={{ marginInlineEnd: 6, verticalAlign: -2 }} />
                  {t('common.departures')}
                </button>
                <button className={`tab ${tab === 'arrival' ? 'active' : ''}`} onClick={() => setTab('arrival')} role="tab" aria-selected={tab === 'arrival'}>
                  <Icon name="landing" size={15} style={{ marginInlineEnd: 6, verticalAlign: -2 }} />
                  {t('common.arrivals')}
                </button>
              </div>

              <label className="search-field">
                <Icon name="search" size={16} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('flights.search')}
                  aria-label={t('flights.search')}
                />
              </label>

              <select className="select-field" value={airline} onChange={(e) => setAirline(e.target.value)} aria-label={t('flights.filterAirline')}>
                <option value="all">{t('common.allAirlines')}</option>
                {airlineOptions.map((a) => (
                  <option key={a.code} value={a.code}>
                    {tx(a.name)}
                  </option>
                ))}
              </select>

              <span className="board-count">
                {t('flights.showing')} {filtered.length} {t('flights.of')} {flights.filter((f) => f.type === tab).length}{' '}
                {t('flights.flights')}
              </span>
            </div>

            <div className="chip-row" style={{ padding: '12px 20px', borderBottom: '1px solid var(--line)' }}>
              <button className={`chip ${terminal === 'all' ? 'active' : ''}`} onClick={() => setTerminal('all')}>
                {t('common.allTerminals')}
              </button>
              {terminals.map((tm) => (
                <button
                  key={tm.id}
                  className={`chip ${terminal === tm.id ? 'active' : ''}`}
                  onClick={() => setTerminal(tm.id)}
                >
                  {tm.code} · {tx(tm.name)}
                </button>
              ))}
            </div>

            <div className="board-head">
              <span>{t('common.time')}</span>
              <span>{t('common.airline')}</span>
              <span>{tab === 'departure' ? t('common.to') : t('common.from')}</span>
              <span>{t('common.gate')}</span>
              <span>{t('common.terminal')}</span>
              <span>{t('common.status')}</span>
            </div>

            <div className="board-list">
              {filtered.length === 0 && (
                <div style={{ padding: 40, textAlign: 'center', color: 'var(--muted)' }}>
                  <p>{t('flights.noFlights')}</p>
                  <button
                    className="btn btn-soft btn-sm"
                    style={{ marginTop: 14 }}
                    onClick={() => {
                      setQuery('');
                      setAirline('all');
                      setTerminal('all');
                    }}
                  >
                    {t('flights.reset')}
                  </button>
                </div>
              )}

              {filtered.map((f, i) => {
                const open = openId === f.id;
                return (
                  <div
                    key={f.id}
                    className={`board-row ${open ? 'expanded' : ''}`}
                    style={{ animationDelay: `${Math.min(i, 12) * 0.02}s` }}
                    onClick={() => setOpenId(open ? null : f.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setOpenId(open ? null : f.id);
                      }
                    }}
                    aria-expanded={open}
                  >
                    <span className="board-time">
                      {formatTime(f.expected, locale)}
                      {f.delay > 0 && (
                        <small style={{ display: 'block', fontSize: '0.7rem', color: 'var(--danger)', fontWeight: 500 }}>
                          {formatTime(f.scheduled, locale)}
                        </small>
                      )}
                    </span>
                    <span className="b-airline">
                      <span className="board-city">{tx(f.airline)}</span>
                      <small className="board-flight" style={{ display: 'block' }}>
                        {f.number}
                      </small>
                    </span>
                    <span className="board-city b-city">
                      {tx(f.city)}
                      <small>{f.city.code}</small>
                    </span>
                    <span className="b-gate" style={{ fontWeight: 600 }}>
                      {f.gate}
                    </span>
                    <span className="b-terminal">
                      {t('common.terminal')} {f.terminal.replace('t', '')}
                    </span>
                    <span className="b-status">
                      <StatusPill status={f.status} />
                    </span>

                    {open && (
                      <div className="board-detail" onClick={(e) => e.stopPropagation()}>
                        <div>
                          <span>{t('flights.aircraft')}</span>
                          <strong>{f.aircraft}</strong>
                        </div>
                        <div>
                          <span>{tab === 'departure' ? t('common.belt') : t('common.belt')}</span>
                          <strong>{tab === 'departure' ? f.gate : `${t('common.belt')} ${f.belt}`}</strong>
                        </div>
                        <div>
                          <span>{t('flights.checkin')}</span>
                          <strong>{formatTime(f.checkIn, locale)}</strong>
                        </div>
                        <div>
                          <span>{t('flights.gateOpens')}</span>
                          <strong>{formatTime(f.gateOpens, locale)}</strong>
                        </div>
                        <div>
                          <span>{t('flights.walk')}</span>
                          <strong>{f.walk}</strong>
                        </div>
                        <div>
                          <span>{t('common.terminal')}</span>
                          <strong>
                            {f.terminal.toUpperCase()} · {tx(terminals.find((x) => x.id === f.terminal)?.name || '')}
                          </strong>
                        </div>
                        <div>
                          <span>{t('common.status')}</span>
                          <strong>{t(`status.${f.status}`)}</strong>
                        </div>
                        <div>
                          <span>{t('common.scheduled') || 'Scheduled'}</span>
                          <strong>{formatTime(f.scheduled, locale)}</strong>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="board-note">
              <Icon name="info" size={15} />
              <span>
                {t('flights.boardNote')} {t('flights.tabNote')}
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
