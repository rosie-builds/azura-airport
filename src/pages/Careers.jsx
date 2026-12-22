import React, { useMemo, useState } from 'react';
import { useI18n } from '../i18n.jsx';
import { Crumbs, Field, Icon, PageHero, Reveal, Section, SectionHead } from '../components/ui.jsx';
import { roles, departments } from '../data/careers.js';

export default function Careers() {
  const { t, tx, isAr } = useI18n();
  const [dept, setDept] = useState('all');
  const [openRole, setOpenRole] = useState(null);
  const [applied, setApplied] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', note: '' });

  const list = useMemo(() => (dept === 'all' ? roles : roles.filter((r) => r.dept === dept)), [dept]);

  const submit = (e) => {
    e.preventDefault();
    setApplied({ code: `AZJ-${Math.random().toString(36).slice(2, 7).toUpperCase()}`, role: openRole });
  };

  const role = roles.find((r) => r.id === openRole);

  return (
    <>
      <PageHero
        image="/img/careers.webp"
        eyebrow={t('nav.careers')}
        title={t('careers.title')}
        lead={t('careers.lead')}
        crumbs={<Crumbs items={[{ label: t('nav.home'), to: '/' }, { label: t('careers.title') }]} />}
      />

      <Section>
        <div className="grid-4" style={{ marginBottom: 44 }}>
          {[
            { icon: 'users', title: { en: 'Shift patterns that are published early', ar: 'جداول مناوبات تُنشر مبكرًا' }, desc: { en: 'Rosters go out three weeks ahead, and swaps are handled in the app.', ar: 'تُنشر الجداول قبل ثلاثة أسابيع، وتُدار التبديلات في التطبيق.' } },
            { icon: 'train', title: { en: 'Travel to work is free', ar: 'الانتقال إلى العمل مجاني' }, desc: { en: 'Staff travel on the AZURA Express and metro at no cost, 24 hours a day.', ar: 'يتنقل العاملون في أزورا إكسبريس والمترو مجانًا على مدار الساعة.' } },
            { icon: 'coffee', title: { en: 'Food at cost', ar: 'طعام بسعر التكلفة' }, desc: { en: 'Two staff canteens and a discount at most airside outlets.', ar: 'مقصفان للعاملين وخصم في معظم منافذ ما بعد الأمن.' } },
            { icon: 'sparkle', title: { en: 'Training that leads somewhere', ar: 'تدريب يؤدي إلى مكان' }, desc: { en: 'Most team leaders here started on the floor.', ar: 'معظم قادة الفرق هنا بدأوا من الأرضية.' } },
          ].map((b, i) => (
            <Reveal key={b.title.en} delay={(i % 4) + 1}>
              <div className="panel-soft" style={{ height: '100%' }}>
                <span className="quick-icon" style={{ width: 38, height: 38, borderRadius: 12 }}>
                  <Icon name={b.icon} size={18} />
                </span>
                <h4 style={{ marginTop: 14, fontSize: '0.98rem' }}>{tx(b.title)}</h4>
                <p className="small muted" style={{ marginTop: 6 }}>
                  {tx(b.desc)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <SectionHead
          eyebrow={t('careers.openRoles')}
          title={tx({ en: `${roles.length} open roles`, ar: `${roles.length} وظيفة متاحة` })}
          action={<span className="board-count">{list.length} {t('common.results')}</span>}
        />
        <div className="chip-row" style={{ marginBottom: 24 }}>
          {departments.map((d) => (
            <button key={d.id} className={`chip ${dept === d.id ? 'active' : ''}`} onClick={() => setDept(d.id)}>
              {tx(d.name)}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gap: 12 }}>
          {list.map((r, i) => {
            const open = openRole === r.id;
            return (
              <Reveal key={r.id} delay={(i % 3) + 1}>
                <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
                  <button
                    onClick={() => {
                      setOpenRole(open ? null : r.id);
                      setApplied(null);
                    }}
                    style={{ width: '100%', textAlign: 'start', padding: '20px 24px', display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}
                    aria-expanded={open}
                  >
                    <div style={{ flex: 1, minWidth: 220 }}>
                      <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem' }}>{tx(r.title)}</strong>
                      <div className="small muted" style={{ marginTop: 4 }}>
                        {tx(departments.find((d) => d.id === r.dept)?.name || '')} · {tx(r.location)}
                      </div>
                    </div>
                    <span className="badge">{tx(r.type)}</span>
                    <span className="badge badge-teal">{tx(r.experience)}</span>
                    <span className="acc-btn" style={{ padding: 0, width: 30 }}>
                      <span className="plus">
                        <Icon name="plus" size={13} />
                      </span>
                    </span>
                  </button>

                  {open && (
                    <div style={{ padding: '0 24px 24px', borderTop: '1px dashed var(--line)' }}>
                      <p style={{ marginTop: 18, color: 'var(--ink-2)' }}>{tx(r.summary)}</p>
                      <h4 style={{ marginTop: 20, fontSize: '0.95rem' }}>{tx({ en: 'What you would do', ar: 'ما ستفعله' })}</h4>
                      <ul className="list-check">
                        {r.duties.map((d) => (
                          <li key={d.en}>
                            <span className="tick">
                              <Icon name="check" size={12} />
                            </span>
                            <span>{tx(d)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="chip-row" style={{ marginTop: 16 }}>
                        {r.skills.map((s) => (
                          <span className="badge" key={s.en}>
                            {tx(s)}
                          </span>
                        ))}
                      </div>

                      {applied && applied.role === r.id ? (
                        <div className="confirm-card" style={{ marginTop: 22 }}>
                          <span className="badge badge-teal">{t('careers.applied')}</span>
                          <div className="confirm-code">{applied.code}</div>
                          <p className="small" style={{ marginTop: 8 }}>
                            {t('careers.appliedNote')}
                          </p>
                        </div>
                      ) : (
                        <form onSubmit={submit} style={{ marginTop: 24 }}>
                          <h4 style={{ fontSize: '0.95rem', marginBottom: 14 }}>{t('careers.apply')}</h4>
                          <div className="form-grid">
                            <Field label={t('common.name')}>
                              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                            </Field>
                            <Field label={t('common.email')}>
                              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                            </Field>
                            <Field label={t('common.phone')}>
                              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                            </Field>
                            <Field label={`${t('common.notes')} (${t('common.optional')})`}>
                              <input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
                            </Field>
                          </div>
                          <button className="btn btn-primary" style={{ marginTop: 16 }} type="submit">
                            {t('common.submit')}
                          </button>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="notice-bar" style={{ marginTop: 30 }}>
          <Icon name="info" size={16} className="nb-icon" />
          <span>
            {isAr
              ? 'هذه الوظائف خيالية وتخص مطارًا تجريبيًا. لا تُرسل أي طلبات إلى جهة توظيف حقيقية.'
              : 'These roles are fictional and belong to a demo airport. No applications are sent to a real employer.'}
          </span>
        </div>
      </Section>
    </>
  );
}
