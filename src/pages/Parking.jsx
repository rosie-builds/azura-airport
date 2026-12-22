import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n, formatDate, formatTime } from '../i18n.jsx';
import { Crumbs, Field, Icon, PageHero, Reveal, Section, SectionHead, useLocalStorage } from '../components/ui.jsx';
import { terminals } from '../data/terminals.js';
import { parkingProducts } from '../data/faq.js';

function toLocalInput(d) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function priceFor(product, from, to) {
  const ms = to.getTime() - from.getTime();
  const hours = Math.max(1, Math.ceil(ms / 3600000));
  const days = Math.max(1, Math.ceil(ms / 86400000));
  if (product.unit === 'hour') {
    const raw = hours * product.price;
    const capped = days * product.dayCap;
    return { total: Math.min(raw, capped), hours, days, unitLabel: 'hour', raw, capped };
  }
  return { total: days * product.price, hours, days, unitLabel: 'day', raw: days * product.price, capped: days * product.price };
}

function ref() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return `AZP-${out}`;
}

export default function Parking() {
  const { t, tx, locale, isAr } = useI18n();
  const now = new Date();
  const [from, setFrom] = useState(() => toLocalInput(new Date(now.getTime() + 3600000)));
  const [to, setTo] = useState(() => toLocalInput(new Date(now.getTime() + 4 * 86400000)));
  const [terminal, setTerminal] = useState('t3');
  const [productId, setProductId] = useState('long');
  const [bookings, setBookings] = useLocalStorage('azura.parking', []);
  const [justBooked, setJustBooked] = useState(null);

  const fromDate = new Date(from);
  const toDate = new Date(to);
  const valid = fromDate instanceof Date && !isNaN(fromDate) && toDate > fromDate;
  const product = parkingProducts.find((p) => p.id === productId) || parkingProducts[0];
  const quote = useMemo(() => (valid ? priceFor(product, fromDate, toDate) : null), [product, from, to]);

  const book = () => {
    if (!valid) return;
    const booking = {
      ref: ref(),
      terminal,
      product: product.id,
      from: fromDate.toISOString(),
      to: toDate.toISOString(),
      total: quote.total,
      created: new Date().toISOString(),
    };
    setBookings([booking, ...bookings]);
    setJustBooked(booking);
  };

  const cancel = (r) => {
    setBookings(bookings.filter((b) => b.ref !== r));
    if (justBooked && justBooked.ref === r) setJustBooked(null);
  };

  return (
    <>
      <PageHero
        image="/img/parking.webp"
        eyebrow={t('nav.parking')}
        title={t('parking.title')}
        lead={t('parking.lead')}
        crumbs={<Crumbs items={[{ label: t('nav.home'), to: '/' }, { label: t('parking.title') }]} />}
      />

      <Section>
        <div className="grid-2" style={{ gridTemplateColumns: 'minmax(0, 1.25fr) minmax(0, 0.75fr)', alignItems: 'start' }}>
          <div>
            <div className="panel">
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
                <span className="quick-icon" style={{ width: 40, height: 40 }}>
                  <Icon name="calendar" size={20} />
                </span>
                <h3 style={{ fontSize: '1.24rem' }}>{t('parking.step1')}</h3>
              </div>

              <div className="form-grid">
                <Field label={t('parking.chooseTerminal')}>
                  <select value={terminal} onChange={(e) => setTerminal(e.target.value)}>
                    {terminals.map((tm) => (
                      <option key={tm.id} value={tm.id}>
                        {tm.code} · {tx(tm.name)}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={t('parking.product')}>
                  <select value={productId} onChange={(e) => setProductId(e.target.value)}>
                    {parkingProducts.map((p) => (
                      <option key={p.id} value={p.id}>
                        {tx(p.name)} · ${p.price}/{p.unit === 'hour' ? t('common.hr') : t('common.perDay')}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={t('parking.entry')}>
                  <input type="datetime-local" value={from} onChange={(e) => setFrom(e.target.value)} />
                </Field>
                <Field label={t('parking.exit')}>
                  <input type="datetime-local" value={to} onChange={(e) => setTo(e.target.value)} />
                </Field>
              </div>

              {!valid && (
                <div className="notice-bar" style={{ marginTop: 16, background: 'var(--danger-soft)', borderColor: 'var(--danger)' }}>
                  <Icon name="info" size={16} className="nb-icon" style={{ color: 'var(--danger)' }} />
                  <span>{t('parking.invalid')}</span>
                </div>
              )}
            </div>

            <div style={{ marginTop: 34 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                <span className="quick-icon" style={{ width: 40, height: 40 }}>
                  <Icon name="car" size={20} />
                </span>
                <h3 style={{ fontSize: '1.24rem' }}>{t('parking.step2')}</h3>
              </div>
              <div style={{ display: 'grid', gap: 10 }}>
                {parkingProducts.map((p) => {
                  const q = valid ? priceFor(p, fromDate, toDate) : null;
                  const available = p.terminals.includes(terminal);
                  return (
                    <button
                      key={p.id}
                      className={`option-card ${productId === p.id ? 'selected' : ''}`}
                      onClick={() => setProductId(p.id)}
                      style={!available ? { opacity: 0.55 } : undefined}
                    >
                      <span className="option-radio" />
                      <span style={{ flex: 1 }}>
                        <span className="option-name">{tx(p.name)}</span>
                        <span className="option-desc" style={{ display: 'block' }}>
                          {tx(p.desc)}
                        </span>
                        <span className="option-desc" style={{ display: 'block', marginTop: 6, color: 'var(--teal-strong)' }}>
                          {t('parking.term')} {terminal.replace('t', '')} · {t('common.and')} {p.walk} {isAr ? 'مشيًا' : 'walk'}
                        </span>
                      </span>
                      <span className="option-price">
                        <strong>
                          ${p.price}
                          <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--muted)' }}>
                            /{p.unit === 'hour' ? t('common.hr') : t('common.perDay')}
                          </span>
                        </strong>
                        {q && (
                          <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--muted)' }}>
                            ${q.total} {t('common.total').toLowerCase()}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div style={{ position: 'sticky', top: 100 }}>
            <div className="panel" style={{ borderColor: 'var(--line-strong)' }}>
              <div className="eyebrow">{t('parking.quote')}</div>
              <div className="quote-line">
                <span>{t('parking.term')}</span>
                <strong>
                  {terminal.toUpperCase()} · {tx(terminals.find((x) => x.id === terminal)?.name || '')}
                </strong>
              </div>
              <div className="quote-line">
                <span>{t('parking.product')}</span>
                <strong>{tx(product.name)}</strong>
              </div>
              <div className="quote-line">
                <span>{t('parking.entry')}</span>
                <strong>{valid ? `${formatDate(fromDate, locale)} · ${formatTime(fromDate, locale)}` : '—'}</strong>
              </div>
              <div className="quote-line">
                <span>{t('parking.exit')}</span>
                <strong>{valid ? `${formatDate(toDate, locale)} · ${formatTime(toDate, locale)}` : '—'}</strong>
              </div>
              <div className="quote-line">
                <span>{t('parking.duration')}</span>
                <strong>
                  {quote ? `${quote.days} ${t('parking.days')} · ${quote.hours} ${t('parking.hours')}` : '—'}
                </strong>
              </div>
              <div className="quote-total">
                <span>{t('common.total')}</span>
                <strong>${quote ? quote.total : 0}</strong>
              </div>
              <button className="btn btn-primary btn-block" style={{ marginTop: 18 }} onClick={book} disabled={!valid}>
                {t('parking.book')}
                <Icon name="arrow" size={16} />
              </button>
              <p className="small muted" style={{ marginTop: 12, textAlign: 'center' }}>
                {isAr ? 'إلغاء مجاني حتى ٢٤ ساعة قبل الوصول · حجز تجريبي' : 'Free cancellation up to 24 hours before arrival · demo booking'}
              </p>
            </div>

            {justBooked && (
              <div className="confirm-card" style={{ marginTop: 16 }}>
                <div style={{ display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: 180 }}>
                    <span className="badge badge-teal">{t('parking.booked')}</span>
                    <div className="confirm-code">{justBooked.ref}</div>
                    <p className="small" style={{ marginTop: 8 }}>
                      {t('parking.bookedNote')}
                    </p>
                  </div>
                  <div className="qr" aria-hidden="true" />
                </div>
              </div>
            )}
          </div>
        </div>
      </Section>

      <Section tight>
        <SectionHead eyebrow={t('parking.myBookings')} title={tx({ en: 'Saved on this device', ar: 'محفوظة على هذا الجهاز' })} />
        {bookings.length === 0 ? (
          <div className="panel-soft" style={{ textAlign: 'center', color: 'var(--muted)' }}>
            {t('parking.noBookings')}
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 10 }}>
            {bookings.map((b) => (
              <div className="panel" key={b.ref} style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, letterSpacing: '0.06em' }}>{b.ref}</div>
                <div style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                  {b.terminal.toUpperCase()} · {tx(parkingProducts.find((p) => p.id === b.product)?.name || '')} ·{' '}
                  {formatDate(new Date(b.from), locale)} → {formatDate(new Date(b.to), locale)}
                </div>
                <div style={{ marginInlineStart: 'auto', display: 'flex', alignItems: 'center', gap: 14 }}>
                  <strong>${b.total}</strong>
                  <button className="btn btn-ghost btn-sm" onClick={() => cancel(b.ref)}>
                    {t('common.cancel')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      <Section tight>
        <Reveal>
          <div className="panel" style={{ display: 'flex', gap: 22, alignItems: 'center', flexWrap: 'wrap', background: 'var(--surface-2)' }}>
            <span className="quick-icon" style={{ width: 46, height: 46 }}>
              <Icon name="help" size={22} />
            </span>
            <div style={{ flex: 1, minWidth: 220 }}>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>{t('parking.help')}</strong>
              <p className="small muted" style={{ marginTop: 4 }}>
                {t('footer.contactNote')} · {t('footer.phone')}
              </p>
            </div>
            <Link className="btn btn-dark" to="/help">
              {t('nav.help')}
            </Link>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
