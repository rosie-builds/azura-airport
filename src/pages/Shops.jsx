import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
import { Crumbs, Icon, PageHero, Reveal, Section } from '../components/ui.jsx';
import { shops, shopCategories } from '../data/shops.js';
import { terminals } from '../data/terminals.js';

export default function Shops() {
  const { t, tx, isAr } = useI18n();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [terminal, setTerminal] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return shops.filter((s) => {
      if (category !== 'all' && s.category !== category) return false;
      if (terminal !== 'all' && s.terminal !== terminal) return false;
      if (!q) return true;
      const hay = [s.name.en, s.name.ar, s.desc.en, s.desc.ar, s.id, s.zone].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }, [query, category, terminal]);

  return (
    <>
      <PageHero
        image="/img/shop-dutyfree.webp"
        eyebrow={t('nav.shops')}
        title={t('shops.title')}
        lead={t('shops.lead')}
        crumbs={<Crumbs items={[{ label: t('nav.home'), to: '/' }, { label: t('shops.title') }]} />}
      />

      <Section>
        <div className="panel" style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <label className="search-field" style={{ flex: '1 1 280px', height: 46 }}>
              <Icon name="search" size={17} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('shops.searchPlaceholder')}
                aria-label={t('shops.searchPlaceholder')}
              />
            </label>
            <select className="select-field" style={{ height: 46 }} value={terminal} onChange={(e) => setTerminal(e.target.value)} aria-label={t('shops.terminal')}>
              <option value="all">{t('common.allTerminals')}</option>
              {terminals.map((tm) => (
                <option key={tm.id} value={tm.id}>
                  {tm.code} · {tx(tm.name)}
                </option>
              ))}
            </select>
            <span className="board-count" style={{ marginInlineStart: 0 }}>
              {filtered.length} {filtered.length === 1 ? t('common.result') : t('common.results')}
            </span>
          </div>
          <div className="chip-row" style={{ marginTop: 16 }}>
            {shopCategories.map((c) => (
              <button key={c.id} className={`chip ${category === c.id ? 'active' : ''}`} onClick={() => setCategory(c.id)}>
                {tx(c.name)}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 && (
          <div className="panel-soft" style={{ textAlign: 'center', color: 'var(--muted)', padding: 48 }}>
            <p>{t('common.noResults')}</p>
            <button
              className="btn btn-soft btn-sm"
              style={{ marginTop: 14 }}
              onClick={() => {
                setQuery('');
                setCategory('all');
                setTerminal('all');
              }}
            >
              {t('common.clear')}
            </button>
          </div>
        )}

        <div className="grid-3">
          {filtered.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) + 1}>
              <Link to={`/shops/${s.id}`} className="card" style={{ display: 'block', height: '100%' }}>
                <div className="card-media">
                  <img src={s.image} alt={tx(s.name)} loading="lazy" />
                  <span className="badge badge-float" style={{ background: 'rgba(10,18,32,.72)', color: '#fff', backdropFilter: 'blur(6px)' }}>
                    {t('common.terminal')} {s.terminal.replace('t', '')}
                  </span>
                </div>
                <div className="card-body">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <span className="news-date">{tx(shopCategories.find((c) => c.id === s.category)?.name || '')}</span>
                  </div>
                  <div className="card-title">{tx(s.name)}</div>
                  <div className="card-sub" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {tx(s.desc)}
                  </div>
                  <div className="card-meta">
                    <span>
                      <Icon name="clock" size={13} style={{ verticalAlign: -2, marginInlineEnd: 4 }} />
                      {s.hours}
                    </span>
                    <span className="dot-sep" />
                    <span>{tx(s.level)}</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="notice-bar" style={{ marginTop: 34 }}>
          <Icon name="info" size={16} className="nb-icon" />
          <span>
            {isAr
              ? 'المتاجر والأسعار هنا تجريبية لموقع خيالي. تحقق من الساعات والأسعار قبل السفر.'
              : 'Stores and prices here are demo content for a fictional airport. Check hours and prices before you travel.'}
          </span>
        </div>
      </Section>
    </>
  );
}
