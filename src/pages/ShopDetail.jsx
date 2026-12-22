import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
import { Crumbs, Icon, Reveal, Section } from '../components/ui.jsx';
import { shopById, shopCategories, shops } from '../data/shops.js';
import { terminals } from '../data/terminals.js';

export default function ShopDetail() {
  const { id } = useParams();
  const { t, tx, isAr } = useI18n();
  const shop = shopById(id);

  if (!shop) return <Navigate to="/shops" replace />;

  const terminal = terminals.find((x) => x.id === shop.terminal);
  const related = shops.filter((s) => s.id !== shop.id && (s.terminal === shop.terminal || s.category === shop.category)).slice(0, 3);
  const category = shopCategories.find((c) => c.id === shop.category);

  return (
    <>
      <header className="page-hero" style={{ paddingBottom: 90 }}>
        <div className="bg">
          <img src={shop.image} alt="" />
        </div>
        <div className="container">
          <Crumbs
            items={[
              { label: t('nav.home'), to: '/' },
              { label: t('shops.title'), to: '/shops' },
              { label: tx(shop.name) },
            ]}
          />
          <div className="eyebrow" style={{ color: '#5fe3d0', marginTop: 18 }}>
            {tx(category?.name || { en: '', ar: '' })} · {t('common.terminal')} {shop.terminal.replace('t', '')}
          </div>
          <h1>{tx(shop.name)}</h1>
          <p className="lead">{tx(shop.desc)}</p>
        </div>
      </header>

      <Section>
        <div className="grid-2" style={{ gridTemplateColumns: 'minmax(0, 1.3fr) minmax(0, 0.7fr)', alignItems: 'start' }}>
          <div>
            <Reveal>
              <div className="media-round" style={{ marginBottom: 30 }}>
                <img src={shop.image} alt={tx(shop.name)} style={{ aspectRatio: '16 / 9' }} />
              </div>
            </Reveal>
            <Reveal delay={1}>
              <h2 style={{ fontSize: 'clamp(22px, 2.6vw, 30px)' }}>{t('shops.about')}</h2>
              <p className="lead" style={{ marginTop: 14, color: 'var(--ink-2)' }}>
                {tx(shop.desc)}
              </p>
              <h3 style={{ fontSize: '1.1rem', marginTop: 30 }}>{t('shops.tags')}</h3>
              <ul className="list-check">
                {shop.tags.map((tag) => (
                  <li key={tag.en}>
                    <span className="tick">
                      <Icon name="check" size={12} />
                    </span>
                    <span>{tx(tag)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div style={{ position: 'sticky', top: 100 }}>
            <div className="panel">
              <div className="eyebrow">{t('common.details')}</div>
              <div className="info-row">
                <span>{t('common.terminal')}</span>
                <strong>
                  {terminal?.code} · {tx(terminal?.name || '')}
                </strong>
              </div>
              <div className="info-row">
                <span>{t('common.location')}</span>
                <strong>{tx(shop.level)}</strong>
              </div>
              <div className="info-row">
                <span>{t('common.zone')}</span>
                <strong>{shop.zone}</strong>
              </div>
              <div className="info-row">
                <span>{t('common.hours')}</span>
                <strong>{shop.hours}</strong>
              </div>
              <div className="info-row">
                <span>{t('common.price')}</span>
                <strong>{shop.price}</strong>
              </div>
              <div className="info-row">
                <span>{t('common.category')}</span>
                <strong>{tx(category?.name || '')}</strong>
              </div>

              <h3 style={{ fontSize: '1rem', marginTop: 24 }}>{t('shops.howToFind')}</h3>
              <p className="small muted" style={{ marginTop: 8 }}>
                {isAr
                  ? `بعد الأمن، اتبع لوحات ${terminal?.code} إلى منطقة ${shop.zone}. ${tx(shop.level)}.`
                  : `After security, follow the ${terminal?.code} signs to zone ${shop.zone}. ${tx(shop.level)}.`}
              </p>
              <div style={{ display: 'grid', gap: 10, marginTop: 18 }}>
                <Link to="/map" className="btn btn-dark btn-block">
                  <Icon name="map" size={16} />
                  {t('nav.map')}
                </Link>
                <Link to={`/terminals/${shop.terminal}`} className="btn btn-ghost btn-block">
                  {t('common.terminal')} {shop.terminal.replace('t', '')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tight>
          <div className="section-head">
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>{t('shops.nearby')}</h2>
            <Link to="/shops" className="link-arrow">
              {t('common.viewAll')}
              <Icon name="arrow" size={15} />
            </Link>
          </div>
          <div className="grid-3">
            {related.map((s, i) => (
              <Reveal key={s.id} delay={i + 1}>
                <Link to={`/shops/${s.id}`} className="card" style={{ display: 'block' }}>
                  <div className="card-media" style={{ aspectRatio: '16 / 10' }}>
                    <img src={s.image} alt={tx(s.name)} loading="lazy" />
                  </div>
                  <div className="card-body" style={{ padding: 18 }}>
                    <div className="card-title" style={{ fontSize: '1rem' }}>
                      {tx(s.name)}
                    </div>
                    <div className="card-sub">
                      {t('common.terminal')} {s.terminal.replace('t', '')} · {tx(s.level)}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
