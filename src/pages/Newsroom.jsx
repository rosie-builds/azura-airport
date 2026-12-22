import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n, formatDate } from '../i18n.jsx';
import { Crumbs, Icon, PageHero, Reveal, Section, SectionHead } from '../components/ui.jsx';
import { news } from '../data/news.js';

export default function Newsroom() {
  const { t, tx, locale } = useI18n();
  const [cat, setCat] = useState('all');
  const categories = useMemo(() => {
    const seen = [];
    news.forEach((n) => {
      const key = n.category.en;
      if (!seen.find((s) => s.en === key)) seen.push(n.category);
    });
    return seen;
  }, []);

  const list = cat === 'all' ? news : news.filter((n) => n.category.en === cat);
  const lead = list[0];
  const rest = list.slice(1);

  return (
    <>
      <PageHero
        image="/img/news1.webp"
        eyebrow={t('nav.newsroom')}
        title={t('news.title')}
        lead={t('news.lead')}
        crumbs={<Crumbs items={[{ label: t('nav.home'), to: '/' }, { label: t('news.title') }]} />}
      />

      <Section>
        <div className="chip-row" style={{ marginBottom: 30 }}>
          <button className={`chip ${cat === 'all' ? 'active' : ''}`} onClick={() => setCat('all')}>
            {t('news.all')}
          </button>
          {categories.map((c) => (
            <button key={c.en} className={`chip ${cat === c.en ? 'active' : ''}`} onClick={() => setCat(c.en)}>
              {tx(c)}
            </button>
          ))}
        </div>

        {lead && (
          <Reveal>
            <Link
              to={`/newsroom/${lead.slug}`}
              className="card"
              style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 0.85fr)', marginBottom: 30 }}
            >
              <div className="card-media" style={{ aspectRatio: 'auto', minHeight: 320 }}>
                <img src={lead.image} alt="" loading="lazy" />
              </div>
              <div className="card-body" style={{ padding: 'clamp(22px, 3vw, 38px)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <span className="news-date">
                  {t('news.latest')} · {formatDate(new Date(lead.date), locale)} · {tx(lead.category)}
                </span>
                <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', marginTop: 12 }}>{tx(lead.title)}</h2>
                <p className="lead" style={{ marginTop: 14 }}>
                  {tx(lead.dek)}
                </p>
                <span className="link-arrow" style={{ marginTop: 22 }}>
                  {t('common.readMore')}
                  <Icon name="arrow" size={16} />
                </span>
              </div>
            </Link>
          </Reveal>
        )}

        <div className="grid-3">
          {rest.map((n, i) => (
            <Reveal key={n.slug} delay={(i % 3) + 1}>
              <Link to={`/newsroom/${n.slug}`} className="card" style={{ display: 'block', height: '100%' }}>
                <div className="card-media" style={{ aspectRatio: '16 / 10' }}>
                  <img src={n.image} alt="" loading="lazy" />
                </div>
                <div className="card-body">
                  <span className="news-date">
                    {formatDate(new Date(n.date), locale)} · {tx(n.category)}
                  </span>
                  <div className="card-title" style={{ marginTop: 8 }}>
                    {tx(n.title)}
                  </div>
                  <p className="card-sub">{tx(n.dek)}</p>
                  <div className="card-meta">
                    <span>
                      {n.readMin} {t('news.minRead')}
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="panel" style={{ marginTop: 40, display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap', background: 'var(--surface-2)' }}>
          <span className="quick-icon" style={{ width: 44, height: 44 }}>
            <Icon name="news" size={20} />
          </span>
          <div style={{ flex: 1, minWidth: 220 }}>
            <strong>{t('news.pressContact')}</strong>
            <p className="small muted">press@azura.example · +00 800 000 000</p>
          </div>
          <Link to="/help" className="btn btn-ghost btn-sm">
            {t('nav.help')}
          </Link>
        </div>
      </Section>
    </>
  );
}
