import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n, formatTime } from '../i18n.jsx';
import { Crumbs, Field, Icon, PageHero, Reveal, Section, SectionHead } from '../components/ui.jsx';
import { railServices, nextTrains, destinations, taxiInfo, ridehail, busRoutes, carHire, hotelShuttles } from '../data/transport.js';
import { terminals } from '../data/terminals.js';

export default function Transport() {
  const { t, tx, locale, isAr } = useI18n();
  const [now, setNow] = useState(new Date());
  const [dest, setDest] = useState(destinations[0].id);
  const [pax, setPax] = useState(1);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  const trains = useMemo(() => nextTrains(now), [now]);
  const destination = destinations.find((d) => d.id === dest) || destinations[0];

  return (
    <>
      <PageHero
        image="/img/transport-rail.webp"
        eyebrow={t('nav.transport')}
        title={t('transport.title')}
        lead={t('transport.lead')}
        crumbs={<Crumbs items={[{ label: t('nav.home'), to: '/' }, { label: t('nav.transport') }]} />}
      />

      <Section>
        <div className="grid-2" style={{ gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)', alignItems: 'start' }}>
          <div>
            <SectionHead eyebrow={t('transport.rail')} title={tx({ en: 'Trains below Terminal 3', ar: 'قطارات أسفل الصالة ٣' })} />
            <div className="board-shell">
              <div className="board-head" style={{ gridTemplateColumns: '90px 1.4fr 1fr 90px' }}>
                <span>{t('common.time')}</span>
                <span>{t('transport.rail')}</span>
                <span>{t('transport.journey')}</span>
                <span>{isAr ? 'الرصيف' : 'Platform'}</span>
              </div>
              {trains.map((tr) => (
                <div key={tr.id} className="board-row" style={{ gridTemplateColumns: '90px 1.4fr 1fr 90px', cursor: 'default' }}>
                  <span className="board-time">{formatTime(tr.time, locale)}</span>
                  <span>
                    <span className="board-city">{tx(tr.service.name)}</span>
                    <small className="board-flight" style={{ display: 'block' }}>
                      {tr.service.stops.map((s) => tx(s)).join(' · ')}
                    </small>
                  </span>
                  <span className="board-city">{tr.service.journey}</span>
                  <span style={{ fontWeight: 600 }}>{tr.platform}</span>
                </div>
              ))}
              <div className="board-note">
                <Icon name="info" size={15} />
                <span>
                  {isAr
                    ? 'مواعيد تقديرية لموقع تجريبي، تتجدد كل نصف دقيقة.'
                    : 'Demo timings for a fictional airport, refreshed every half minute.'}
                </span>
              </div>
            </div>

            <div className="grid-3" style={{ marginTop: 22 }}>
              {railServices.map((s) => (
                <div className="panel-soft" key={s.id}>
                  <div className="badge badge-teal">${s.fare}</div>
                  <h4 style={{ marginTop: 12, fontSize: '1.02rem' }}>{tx(s.name)}</h4>
                  <p className="small muted" style={{ marginTop: 6 }}>
                    {tx(s.desc)}
                  </p>
                  <div className="card-meta">
                    <span>{s.frequency}</span>
                    <span className="dot-sep" />
                    <span>{s.journey}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: 'sticky', top: 100 }}>
            <div className="panel">
              <div className="eyebrow">{t('transport.estimate')}</div>
              <h3 style={{ fontSize: '1.24rem' }}>{t('transport.calculate')}</h3>
              <div style={{ display: 'grid', gap: 14, marginTop: 18 }}>
                <Field label={t('transport.destination')}>
                  <select value={dest} onChange={(e) => setDest(e.target.value)}>
                    {destinations.map((d) => (
                      <option key={d.id} value={d.id}>
                        {tx(d.name)}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={isAr ? 'عدد المسافرين' : 'Passengers'}>
                  <select value={pax} onChange={(e) => setPax(Number(e.target.value))}>
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <div className="quote-total" style={{ marginTop: 8 }}>
                <span>{t('transport.estimated')}</span>
                <strong>${(destination.taxi + Math.max(0, pax - 2) * 3).toFixed(0)}</strong>
              </div>
              <div className="info-row">
                <span>{t('transport.journey')}</span>
                <strong>{destination.minutes} min</strong>
              </div>
              <div className="info-row">
                <span>{isAr ? 'المسافة' : 'Distance'}</span>
                <strong>{destination.km} km</strong>
              </div>
              <div className="info-row">
                <span>{t('transport.rail')}</span>
                <strong>${destination.metro}</strong>
              </div>
              <p className="small muted" style={{ marginTop: 12 }}>
                {tx(destination.note)}
              </p>
              <p className="small muted" style={{ marginTop: 6 }}>
                {isAr ? 'تقدير تجريبي، لا يشمل الأمتعة أو رسوم الطريق.' : 'Demo estimate, excluding luggage and road tolls.'}
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tight>
        <SectionHead eyebrow={t('transport.taxi')} title={tx({ en: 'Taxi ranks by terminal', ar: 'مواقف التاكسي حسب الصالة' })} />
        <div className="grid-2">
          {taxiInfo.map((ti) => {
            const tm = terminals.find((x) => x.id === ti.terminal);
            return (
              <div className="panel-soft" key={ti.terminal} style={{ display: 'flex', gap: 14 }}>
                <span className="quick-icon" style={{ width: 40, height: 40, flexShrink: 0 }}>
                  <Icon name="car" size={18} />
                </span>
                <div>
                  <strong style={{ display: 'block' }}>
                    {tm?.code} · {tx(tm?.name || '')}
                  </strong>
                  <span className="small muted">{tx(ti.point)}</span>
                  <span className="small" style={{ display: 'block', color: 'var(--teal-strong)', marginTop: 4 }}>
                    {tx(ti.note)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section tight>
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div>
            <SectionHead eyebrow={t('transport.rideshare')} title={tx({ en: 'Where ride-hail picks up', ar: 'أين تلتقي تطبيقات النقل' })} />
            <div className="panel">
              {ridehail.map((r) => (
                <div className="info-row" key={r.zone}>
                  <span>
                    {r.zone} · {t('common.terminal')} {r.terminal.replace('t', '')}
                  </span>
                  <strong>{tx(r.note)}</strong>
                </div>
              ))}
              <p className="small muted" style={{ marginTop: 14 }}>
                {isAr
                  ? 'استخدم المناطق المخصصة فقط؛ المركبات لا تنتظر على الرصيف.'
                  : 'Use the marked zones only; vehicles cannot wait at the kerb.'}
              </p>
            </div>
          </div>
          <div>
            <SectionHead eyebrow={t('transport.bus')} title={tx({ en: 'Buses and coaches', ar: 'الحافلات' })} />
            <div className="panel">
              {busRoutes.map((b) => (
                <div className="info-row" key={b.id}>
                  <span>
                    <strong style={{ color: 'var(--ink)' }}>{tx(b.name)}</strong>
                    <br />
                    <span className="small">{tx(b.stop)}</span>
                  </span>
                  <strong style={{ whiteSpace: 'nowrap' }}>
                    ${b.fare} · {b.every}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tight>
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div>
            <SectionHead eyebrow={t('transport.rental')} title={tx({ en: 'Car hire desks', ar: 'مكاتب تأجير السيارات' })} />
            <div className="panel">
              {carHire.map((c) => (
                <div className="info-row" key={c.name.en}>
                  <span>
                    <strong style={{ color: 'var(--ink)' }}>{tx(c.name)}</strong>
                    <br />
                    <span className="small">{tx(c.desk)}</span>
                  </span>
                  <strong style={{ whiteSpace: 'nowrap' }}>{c.hours}</strong>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHead eyebrow={t('transport.hotel')} title={tx({ en: 'Hotel shuttles', ar: 'حافلات الفنادق' })} />
            <div className="panel">
              {hotelShuttles.map((h) => (
                <div className="info-row" key={h.name.en}>
                  <span>{tx(h.name)}</span>
                  <strong style={{ maxWidth: '55%', textAlign: 'end' }}>{tx(h.stop)}</strong>
                </div>
              ))}
            </div>
            <div className="media-round" style={{ marginTop: 18 }}>
              <img src="/img/transport-rental.webp" alt="" loading="lazy" style={{ aspectRatio: '16 / 9' }} />
            </div>
          </div>
        </div>
      </Section>

      <Section tight>
        <Reveal>
          <div className="cta-band">
            <img src="/img/transport-taxi.webp" alt="" loading="lazy" />
            <h2>{tx({ en: 'Arriving by car? Reserve a space first.', ar: 'قادم بالسيارة؟ احجز موقفك أولًا.' })}</h2>
            <p>{t('parking.lead')}</p>
            <div style={{ marginTop: 22 }}>
              <Link to="/parking" className="btn btn-primary">
                {t('nav.parking')}
                <Icon name="arrow" size={16} />
              </Link>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
