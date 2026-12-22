import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n, formatDate } from '../i18n.jsx';
import { Crumbs, Field, Icon, PageHero, Reveal, Section, SectionHead } from '../components/ui.jsx';
import { lounges } from '../data/lounges.js';
import { terminals } from '../data/terminals.js';

export default function Lounges() {
  const { t, tx, locale, isAr } = useI18n();
  const [selected, setSelected] = useState(lounges[0].id);
  const [date, setDate] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10));
  const [guests, setGuests] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(null);

  const lounge = lounges.find((l) => l.id === selected) || lounges[0];
  const total = lounge.price * guests;

  const reserve = (e) => {
    e.preventDefault();
    const code = `AZL-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    setDone({ code, lounge: lounge.id, date, guests, total, name });
  };

  return (
    <>
      <PageHero
        image="/img/lounge-premium.webp"
        eyebrow={t('nav.lounges')}
        title={t('lounges.title')}
        lead={t('lounges.lead')}
        crumbs={<Crumbs items={[{ label: t('nav.home'), to: '/' }, { label: t('lounges.title') }]} />}
      />

      <Section>
        <div style={{ display: 'grid', gap: 22 }}>
          {lounges.map((l, i) => {
            const tm = terminals.find((x) => x.id === l.terminal);
            return (
              <Reveal key={l.id} delay={(i % 3) + 1}>
                <div className="card" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.8fr) minmax(0, 1.2fr)', alignItems: 'stretch' }}>
                  <div className="card-media" style={{ aspectRatio: 'auto', minHeight: 260 }}>
                    <img src={l.image} alt={tx(l.name)} loading="lazy" />
                  </div>
                  <div className="card-body" style={{ padding: 'clamp(20px, 2.6vw, 30px)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                      <span className="badge badge-teal">
                        {tm?.code} · {tx(tm?.name || '')}
                      </span>
                      <span className="news-date">{tx(l.hours)}</span>
                    </div>
                    <h3 style={{ fontSize: 'clamp(21px, 2.2vw, 28px)', marginTop: 12 }}>{tx(l.name)}</h3>
                    <p className="lead" style={{ marginTop: 10, fontSize: '0.96rem' }}>
                      {tx(l.desc)}
                    </p>
                    <div className="chip-row" style={{ marginTop: 16 }}>
                      {l.amenities.slice(0, 4).map((a) => (
                        <span className="badge" key={a.en}>
                          {tx(a)}
                        </span>
                      ))}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 20, flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 600 }}>
                        ${l.price}
                        <span style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 500 }}> / {t('lounges.pass')}</span>
                      </span>
                      <button
                        className="btn btn-dark btn-sm"
                        onClick={() => {
                          setSelected(l.id);
                          setDone(null);
                          document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }}
                      >
                        {t('lounges.bookPass')}
                      </button>
                      <span className="small muted">
                        {t('lounges.maxStay')}: {tx(l.maxStay)}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section tight id="reserve">
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div>
            <SectionHead eyebrow={t('lounges.bookPass')} title={tx({ en: 'Reserve a day pass', ar: 'احجز تصريحًا يوميًا' })} lead={tx({ en: 'Demo reservation: no payment is taken and no pass is issued.', ar: 'حجز تجريبي: لا يتم أي دفع ولا يُصدر تصريح فعلي.' })} />
            <form className="panel" onSubmit={reserve}>
              <div className="form-grid">
                <Field label={t('nav.lounges')} className="span-2">
                  <select value={selected} onChange={(e) => setSelected(e.target.value)}>
                    {lounges.map((l) => (
                      <option key={l.id} value={l.id}>
                        {tx(l.name)} · {l.terminal.toUpperCase()} · ${l.price}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={t('common.date')}>
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                </Field>
                <Field label={isAr ? 'عدد الضيوف' : 'Guests'}>
                  <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={t('common.name')}>
                  <input value={name} onChange={(e) => setName(e.target.value)} required placeholder={isAr ? 'اسمك' : 'Your name'} />
                </Field>
                <Field label={t('common.email')}>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" />
                </Field>
              </div>
              <div className="quote-total" style={{ marginTop: 18 }}>
                <span>{t('common.total')}</span>
                <strong>${total}</strong>
              </div>
              <button className="btn btn-primary btn-block" style={{ marginTop: 16 }} type="submit">
                {t('lounges.bookPass')}
              </button>
            </form>
          </div>

          <div>
            {done ? (
              <div className="confirm-card">
                <span className="badge badge-teal">{t('lounges.booked')}</span>
                <div className="confirm-code">{done.code}</div>
                <div className="info-row" style={{ marginTop: 16 }}>
                  <span>{t('nav.lounges')}</span>
                  <strong>{tx(lounges.find((l) => l.id === done.lounge)?.name || '')}</strong>
                </div>
                <div className="info-row">
                  <span>{t('common.date')}</span>
                  <strong>{formatDate(new Date(done.date), locale)}</strong>
                </div>
                <div className="info-row">
                  <span>{isAr ? 'الضيوف' : 'Guests'}</span>
                  <strong>{done.guests}</strong>
                </div>
                <div className="info-row">
                  <span>{t('common.total')}</span>
                  <strong>${done.total}</strong>
                </div>
                <p className="small" style={{ marginTop: 14 }}>
                  {isAr
                    ? 'احتفظ بهذا الرقم. هذا حجز تجريبي فقط ولا يمثل تصريح دخول حقيقيًا.'
                    : 'Keep this reference. This is a demo reservation, not a real lounge pass.'}
                </p>
              </div>
            ) : (
              <div className="panel" style={{ background: 'var(--surface-2)' }}>
                <div className="eyebrow">{t('lounges.access')}</div>
                <h3 style={{ fontSize: '1.2rem' }}>{tx(lounge.name)}</h3>
                <ul className="list-check">
                  {lounge.access.map((a) => (
                    <li key={a.en}>
                      <span className="tick">
                        <Icon name="check" size={12} />
                      </span>
                      <span>{tx(a)}</span>
                    </li>
                  ))}
                </ul>
                <div className="info-row" style={{ marginTop: 14 }}>
                  <span>{t('lounges.children')}</span>
                  <strong>{tx(lounge.children)}</strong>
                </div>
                <div className="info-row">
                  <span>{t('lounges.dress')}</span>
                  <strong>{tx(lounge.dress)}</strong>
                </div>
                <div className="info-row">
                  <span>{t('lounges.maxStay')}</span>
                  <strong>{tx(lounge.maxStay)}</strong>
                </div>
                <Link to={`/terminals/${lounge.terminal}`} className="link-arrow" style={{ marginTop: 16 }}>
                  {t('common.terminal')} {lounge.terminal.replace('t', '')}
                  <Icon name="arrow" size={15} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
