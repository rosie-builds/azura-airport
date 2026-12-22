import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
import { Crumbs, Field, Icon, PageHero, Reveal, Section, SectionHead } from '../components/ui.jsx';
import { terminals } from '../data/terminals.js';

const assistanceTypes = [
  { id: 'mobility', label: { en: 'Mobility assistance (wheelchair)', ar: 'مساعدة حركة (كرسي متحرك)' } },
  { id: 'visual', label: { en: 'Visual impairment guidance', ar: 'مرافقة لضعف البصر' } },
  { id: 'hearing', label: { en: 'Hearing support', ar: 'دعم للسمع' } },
  { id: 'hidden', label: { en: 'Hidden disability (lanyard)', ar: 'إعاقة غير ظاهرة (شريط)' } },
  { id: 'medical', label: { en: 'Medical or oxygen support', ar: 'دعم طبي أو أوكسجين' } },
  { id: 'minor', label: { en: 'Unaccompanied minor', ar: 'قاصر غير مصحوب' } },
];

const facilities = [
  { icon: 'access', title: { en: 'Step-free from kerb to gate', ar: 'مسار بلا درجات من الرصيف إلى البوابة' }, desc: { en: 'Lifts at every level change, and tactile paving along the main routes.', ar: 'مصاعد عند كل تغيير مستوى، وأرضيات لمسية على المسارات الرئيسية.' } },
  { icon: 'users', title: { en: 'Changing Places toilets', ar: 'دورات Changing Places' }, desc: { en: 'In Terminals 1, 3 and 5, with a hoist and an adult changing bench.', ar: 'في الصالات 1 و3 و5، مع رافعة وطاولة تغيير للبالغين.' } },
  { icon: 'help', title: { en: 'Assistance desks', ar: 'مكاتب المساعدة' }, desc: { en: 'Staffed 24 hours in every arrivals hall and after security in T3.', ar: 'بفريق على مدار الساعة في كل صالة وصول وبعد الأمن في الصالة 3.' } },
  { icon: 'car', title: { en: 'Accessible parking', ar: 'مواقف مهيأة' }, desc: { en: 'Wider bays next to lifts in P1, P3 and P5, free for Blue Badge holders for the first two hours.', ar: 'مواقف أوسع بجوار المصاعد في P1 وP3 وP5، مجانية لحاملي بطاقة ذوي الاحتياجات لأول ساعتين.' } },
  { icon: 'wifi', title: { en: 'Hearing loops and quiet calls', ar: 'حلقات سمعية ومكالمات هادئة' }, desc: { en: 'Induction loops at every information desk and two quiet call booths per terminal.', ar: 'حلقات تحريض مغناطيسي في كل مكتب معلومات وكشكين هادئين للمكالمات بكل صالة.' } },
  { icon: 'sparkle', title: { en: 'Sensory room', ar: 'غرفة حسية' }, desc: { en: 'Terminal 2, beside gate B7. Free, 30-minute slots, bookable at guest services.', ar: 'الصالة 2، بجوار البوابة B7. مجانية، فترات 30 دقيقة، تُحجز في خدمات الضيوف.' } },
  { icon: 'train', title: { en: 'Accessible rail and taxi', ar: 'قطار وتاكسي مهيأان' }, desc: { en: 'Level boarding on the AZURA Express, and accessible taxis on request at every rank.', ar: 'صعود مستوٍ في أزورا إكسبريس، وسيارات تاكسي مهيأة عند الطلب في كل موقف.' } },
  { icon: 'bag', title: { en: 'Service animal relief areas', ar: 'مناطق راحة حيوانات الخدمة' }, desc: { en: 'Two airside relief areas in T3 and one landside beside each arrivals hall.', ar: 'منطقتان بعد الأمن في الصالة 3 وواحدة قبل الأمن بجوار كل صالة وصول.' } },
];

const journey = [
  { title: { en: 'Before you travel', ar: 'قبل السفر' }, desc: { en: 'Book assistance through your airline at least 48 hours ahead, or turn up and ask. No medical proof is required.', ar: 'احجز المساعدة عبر شركة الطيران قبل 48 ساعة على الأقل، أو اطلبها عند الوصول. لا يُطلب أي إثبات طبي.' } },
  { title: { en: 'At the kerb', ar: 'عند الرصيف' }, desc: { en: 'Use the assistance call point at each drop-off bay, or ask any member of staff in a teal lanyard.', ar: 'استخدم نقطة نداء المساعدة في كل منطقة إنزال، أو اسأل أي موظف يرتدي شريطًا فيروزيًا.' } },
  { title: { en: 'Check-in and security', ar: 'تسجيل الوصول والأمن' }, desc: { en: 'A dedicated lane at every terminal. You can ask for a private search, and a companion can stay with you.', ar: 'ممر مخصص في كل صالة. يمكنك طلب تفتيش خاص، ويمكن لمرافقك البقاء معك.' } },
  { title: { en: 'To the gate', ar: 'إلى البوابة' }, desc: { en: 'You will be taken to the gate in time for pre-boarding. Tell the team if you would rather board last.', ar: 'سيتم توصيلك إلى البوابة قبل بدء الصعود. أخبر الفريق إن كنت تفضل الصعود أخيرًا.' } },
  { title: { en: 'On arrival', ar: 'عند الوصول' }, desc: { en: 'Assistance meets the aircraft and takes you to baggage, customs and your onward transport.', ar: 'تلتقي المساعدة بالطائرة وتوصلك إلى الأمتعة والجمارك ووسيلة النقل التالية.' } },
];

export default function Accessibility() {
  const { t, tx, isAr } = useI18n();
  const [type, setType] = useState('mobility');
  const [flight, setFlight] = useState('');
  const [date, setDate] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10));
  const [terminal, setTerminal] = useState('t3');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [sent, setSent] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    setSent({ code: `AZA-${Math.random().toString(36).slice(2, 7).toUpperCase()}`, type, flight, date, terminal });
  };

  return (
    <>
      <PageHero
        image="/img/access.webp"
        eyebrow={t('nav.accessibility')}
        title={t('access.title')}
        lead={t('access.lead')}
        crumbs={<Crumbs items={[{ label: t('nav.home'), to: '/' }, { label: t('access.title') }]} />}
      />

      <Section>
        <div className="grid-2" style={{ gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.1fr)', alignItems: 'start' }}>
          <div style={{ position: 'sticky', top: 100 }}>
            <div className="panel">
              <div className="eyebrow">{t('access.request')}</div>
              <h3 style={{ fontSize: '1.24rem' }}>{t('access.request')}</h3>
              {sent ? (
                <div className="confirm-card" style={{ marginTop: 18 }}>
                  <span className="badge badge-teal">{t('access.sent')}</span>
                  <div className="confirm-code">{sent.code}</div>
                  <div className="info-row" style={{ marginTop: 14 }}>
                    <span>{t('access.type')}</span>
                    <strong>{tx(assistanceTypes.find((a) => a.id === sent.type)?.label || '')}</strong>
                  </div>
                  <div className="info-row">
                    <span>{t('access.flight')}</span>
                    <strong>{sent.flight || '—'}</strong>
                  </div>
                  <div className="info-row">
                    <span>{t('access.when')}</span>
                    <strong>{sent.date}</strong>
                  </div>
                  <div className="info-row">
                    <span>{t('common.terminal')}</span>
                    <strong>{sent.terminal.toUpperCase()}</strong>
                  </div>
                  <p className="small" style={{ marginTop: 14 }}>
                    {t('access.sentNote')}
                  </p>
                  <button className="btn btn-ghost btn-sm" style={{ marginTop: 14 }} onClick={() => setSent(null)}>
                    {isAr ? 'طلب آخر' : 'Make another request'}
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} style={{ marginTop: 16 }}>
                  <div style={{ display: 'grid', gap: 14 }}>
                    <Field label={t('access.type')}>
                      <select value={type} onChange={(e) => setType(e.target.value)}>
                        {assistanceTypes.map((a) => (
                          <option key={a.id} value={a.id}>
                            {tx(a.label)}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <div className="form-grid">
                      <Field label={t('access.flight')}>
                        <input value={flight} onChange={(e) => setFlight(e.target.value)} placeholder="AZ 482" required />
                      </Field>
                      <Field label={t('access.when')}>
                        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                      </Field>
                      <Field label={t('common.terminal')}>
                        <select value={terminal} onChange={(e) => setTerminal(e.target.value)}>
                          {terminals.map((tm) => (
                            <option key={tm.id} value={tm.id}>
                              {tm.code} · {tx(tm.name)}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Field label={t('common.name')}>
                        <input value={name} onChange={(e) => setName(e.target.value)} required placeholder={isAr ? 'اسمك' : 'Your name'} />
                      </Field>
                      <Field label={t('common.phone')} className="span-2">
                        <input value={contact} onChange={(e) => setContact(e.target.value)} placeholder="+00 000 000 000" />
                      </Field>
                      <Field label={`${t('common.notes')} (${t('common.optional')})`} className="span-2">
                        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={isAr ? 'أي شيء يجب أن يعرفه الفريق' : 'Anything the team should know'} />
                      </Field>
                    </div>
                  </div>
                  <button className="btn btn-primary btn-block" style={{ marginTop: 18 }} type="submit">
                    {t('common.submit')}
                  </button>
                </form>
              )}
            </div>
          </div>

          <div>
            <SectionHead eyebrow={t('access.facilities')} title={tx({ en: 'What is available', ar: 'ما هو متاح' })} />
            <div className="grid-2">
              {facilities.map((f, i) => (
                <Reveal key={f.title.en} delay={(i % 2) + 1}>
                  <div className="panel-soft" style={{ height: '100%' }}>
                    <span className="quick-icon" style={{ width: 38, height: 38, borderRadius: 12 }}>
                      <Icon name={f.icon} size={18} />
                    </span>
                    <h4 style={{ marginTop: 14, fontSize: '1rem' }}>{tx(f.title)}</h4>
                    <p className="small muted" style={{ marginTop: 6 }}>
                      {tx(f.desc)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tight>
        <SectionHead eyebrow={t('access.steps')} title={tx({ en: 'From door to seat', ar: 'من الباب إلى المقعد' })} />
        <div style={{ display: 'grid', gap: 0 }}>
          {journey.map((j, i) => (
            <Reveal key={j.title.en} delay={(i % 3) + 1}>
              <div style={{ display: 'flex', gap: 20, padding: '22px 0', borderBottom: '1px solid var(--line)' }}>
                <span
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: 'var(--teal-soft)',
                    color: 'var(--teal-strong)',
                    display: 'grid',
                    placeItems: 'center',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </span>
                <div>
                  <h4 style={{ fontSize: '1.05rem' }}>{tx(j.title)}</h4>
                  <p className="muted" style={{ marginTop: 6, maxWidth: '70ch' }}>
                    {tx(j.desc)}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tight>
        <SectionHead eyebrow={t('access.contact')} title={tx({ en: 'Where to find us', ar: 'أين تجدنا' })} />
        <div className="grid-5">
          {terminals.map((tm) => (
            <div className="panel-soft" key={tm.id}>
              <strong style={{ display: 'block' }}>{tm.code}</strong>
              <span className="small muted">
                {isAr ? 'طابق الوصول، بجوار أحزمة الأمتعة' : 'Arrivals level, beside the baggage belts'}
              </span>
              <div style={{ marginTop: 10, fontSize: '0.85rem' }}>24h</div>
            </div>
          ))}
        </div>
        <div className="notice-bar" style={{ marginTop: 24 }}>
          <Icon name="info" size={16} className="nb-icon" />
          <span>
            {isAr
              ? 'إن احتجت مساعدة عاجلة داخل المطار، تحدث إلى أي موظف أو استخدم نقاط النداء الفيروزية.'
              : 'If you need urgent help inside the airport, speak to any member of staff or use a teal call point.'}{' '}
            <Link to="/help" style={{ textDecoration: 'underline' }}>
              {t('nav.help')}
            </Link>
          </span>
        </div>
      </Section>
    </>
  );
}
