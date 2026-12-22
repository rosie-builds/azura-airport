import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
import { Crumbs, Icon, PageHero, Reveal, Section, SectionHead } from '../components/ui.jsx';
import { terminals } from '../data/terminals.js';

const before = [
  { en: 'Check your terminal and gate on the flight board the morning you fly', ar: 'تحقق من صالتك وبوابتك على لوحة الرحلات صباح السفر' },
  { en: 'Pack liquids in one clear bag, 100 ml each', ar: 'احزم السوائل في كيس شفاف واحد، 100 مل لكل عبوة' },
  { en: 'Download your boarding pass and add it to your wallet', ar: 'حمّل بطاقة الصعود وأضفها إلى محفظتك' },
  { en: 'Book parking, a lounge pass or assistance if you need them', ar: 'احجز الموقف أو تصريح الصالة أو المساعدة إن احتجت' },
  { en: 'Charge your phone and any power bank', ar: 'اشحن هاتفك وأي بطارية متنقلة' },
];

const atAirport = [
  { en: 'Arrive three hours before long-haul, two before short-haul', ar: 'اصل قبل ثلاث ساعات للرحلات الطويلة وساعتين للقصيرة' },
  { en: 'Drop bags at the check-in island for your airline', ar: 'سلّم الأمتعة في جزيرة تسجيل الوصول الخاصة بشركتك' },
  { en: 'Clear security, then follow the gate letter', ar: 'اجتز الأمن ثم اتبع حرف البوابة' },
  { en: 'Fill water bottles after security, at the refill stations', ar: 'املأ قوارير الماء بعد الأمن في محطات التعبئة' },
  { en: 'Be at the gate 40 minutes before departure', ar: 'كن عند البوابة قبل 40 دقيقة من المغادرة' },
];

const afterLanding = [
  { en: 'Follow the arrivals signs to immigration or the transfer desk', ar: 'اتبع لوحات الوصول إلى الجوازات أو مكتب الترانزيت' },
  { en: 'Collect bags from the belt shown on the arrivals board', ar: 'استلم الأمتعة من الحزام الظاهر على لوحة الوصول' },
  { en: 'Choose the green or red customs channel', ar: 'اختر الممر الأخضر أو الأحمر في الجمارك' },
  { en: 'Rail, taxi and ride-hail are all on level 0', ar: 'القطار والتاكسي وتطبيقات النقل كلها في الطابق 0' },
  { en: 'Guest services can help with lost bags and onward travel', ar: 'خدمات الضيوف تساعد في الأمتعة المفقودة والسفر التالي' },
];

export default function Plan() {
  const { t, tx, isAr } = useI18n();
  const [q, setQ] = useState('');

  const matches = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    return terminals.filter((tm) =>
      tm.airlines.some((a, i) => a.toLowerCase().includes(query) || (tm.airlinesAr?.[i] || '').includes(q.trim()))
    );
  }, [q]);

  return (
    <>
      <PageHero
        image="/img/t1.webp"
        eyebrow={t('nav.plan')}
        title={t('plan.title')}
        lead={t('plan.lead')}
        crumbs={<Crumbs items={[{ label: t('nav.home'), to: '/' }, { label: t('plan.title') }]} />}
      />

      <Section>
        <div className="panel" style={{ marginBottom: 40 }}>
          <div className="eyebrow">{t('plan.findTerminal')}</div>
          <h2 style={{ fontSize: 'clamp(22px, 2.6vw, 30px)' }}>{t('plan.findTerminalLead')}</h2>
          <div className="form-grid" style={{ marginTop: 20, gridTemplateColumns: 'minmax(0, 1fr) auto', alignItems: 'end' }}>
            <label className="search-field" style={{ height: 50 }}>
              <Icon name="search" size={17} />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t('plan.airlinePlaceholder')}
                aria-label={t('plan.airlinePlaceholder')}
              />
            </label>
            <Link to="/terminals" className="btn btn-ghost">
              {t('terminals.all')}
            </Link>
          </div>

          {q.trim() && (
            <div style={{ marginTop: 20 }}>
              {matches.length === 0 ? (
                <p className="small muted">{t('plan.notFound')}</p>
              ) : (
                <div style={{ display: 'grid', gap: 10 }}>
                  {matches.map((tm) => (
                    <Link
                      key={tm.id}
                      to={`/terminals/${tm.id}`}
                      className="panel-soft"
                      style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 16 }}
                    >
                      <span className="badge badge-teal">{tm.code}</span>
                      <strong style={{ flex: 1 }}>
                        {t('plan.yourTerminal')}: {tx(tm.name)}
                      </strong>
                      <span className="small muted">{tm.gates} {t('terminals.gates')}</span>
                      <Icon name="arrow" size={16} />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="grid-3">
          {[
            { title: t('plan.before'), items: before, icon: 'bag' },
            { title: t('plan.atAirport'), items: atAirport, icon: 'plane' },
            { title: t('plan.afterLanding'), items: afterLanding, icon: 'landing' },
          ].map((col, i) => (
            <Reveal key={col.title} delay={i + 1}>
              <div className="panel" style={{ height: '100%' }}>
                <span className="quick-icon" style={{ width: 42, height: 42 }}>
                  <Icon name={col.icon} size={20} />
                </span>
                <h3 style={{ fontSize: '1.16rem', marginTop: 14 }}>{col.title}</h3>
                <ul className="list-check">
                  {col.items.map((it) => (
                    <li key={it.en}>
                      <span className="tick">
                        <Icon name="check" size={12} />
                      </span>
                      <span>{tx(it)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tight>
        <SectionHead eyebrow={t('nav.transport')} title={tx({ en: 'Build the rest of the trip', ar: 'أكمل بقية الرحلة' })} />
        <div className="grid-4">
          {[
            { to: '/flights', icon: 'plane', title: t('nav.flights'), sub: t('home.quick.flightsSub') },
            { to: '/parking', icon: 'car', title: t('nav.parking'), sub: t('home.quick.parkingSub') },
            { to: '/lounges', icon: 'ticket', title: t('nav.lounges'), sub: tx({ en: 'Day passes from $32', ar: 'تصاريح من 32 دولارًا' }) },
            { to: '/accessibility', icon: 'access', title: t('nav.accessibility'), sub: t('home.access.lead') },
          ].map((c) => (
            <Link to={c.to} className="panel-soft" key={c.to} style={{ display: 'block' }}>
              <span className="quick-icon" style={{ width: 38, height: 38, borderRadius: 12 }}>
                <Icon name={c.icon} size={18} />
              </span>
              <strong style={{ display: 'block', marginTop: 14 }}>{c.title}</strong>
              <span className="small muted">{c.sub}</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section tight>
        <div className="cta-band">
          <img src="/img/hero-dusk.webp" alt="" loading="lazy" />
          <h2>{tx({ en: 'Five terminals. One connected journey.', ar: 'خمس صالات. رحلة واحدة متصلة.' })}</h2>
          <p>{tx({ en: 'Check the board, then let the map show you the way.', ar: 'تحقق من اللوحة، ثم دع الخريطة تدلك على الطريق.' })}</p>
          <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
            <Link to="/flights" className="btn btn-primary">
              {t('nav.flightStatus')}
            </Link>
            <Link to="/map" className="btn btn-on-image">
              {t('nav.map')}
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
