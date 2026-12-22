import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useI18n, formatDate } from '../i18n.jsx';
import { Crumbs, Icon, Reveal, Section, SectionHead } from '../components/ui.jsx';
import { news, newsBySlug } from '../data/news.js';

export default function Article() {
  const { slug } = useParams();
  const { t, tx, locale } = useI18n();
  const article = newsBySlug(slug);

  if (!article) return <Navigate to="/newsroom" replace />;

  const related = news.filter((n) => n.slug !== article.slug).slice(0, 3);

  return (
    <>
      <header className="page-hero" style={{ paddingBottom: 100 }}>
        <div className="bg">
          <img src={article.image} alt="" />
        </div>
        <div className="container">
          <Crumbs
            items={[
              { label: t('nav.home'), to: '/' },
              { label: t('news.title'), to: '/newsroom' },
              { label: tx(article.category) },
            ]}
          />
          <div className="eyebrow" style={{ color: '#5fe3d0', marginTop: 18 }}>
            {tx(article.category)} · {formatDate(new Date(article.date), locale)} · {article.readMin} {t('news.minRead')}
          </div>
          <h1 style={{ maxWidth: '22ch' }}>{tx(article.title)}</h1>
          <p className="lead">{tx(article.dek)}</p>
        </div>
      </header>

      <Section>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 300px', gap: 40, alignItems: 'start' }}>
          <article>
            <Reveal>
              <div className="media-round" style={{ marginBottom: 32 }}>
                <img src={article.image} alt="" style={{ aspectRatio: '16 / 9' }} />
              </div>
            </Reveal>
            <div className="article-body">
              {article.body.map((b, i) =>
                b.type === 'quote' ? (
                  <blockquote className="pull-quote" key={i}>
                    {tx(b.text)}
                  </blockquote>
                ) : (
                  <p key={i}>{tx(b.text)}</p>
                )
              )}
            </div>
            <div className="panel-soft" style={{ marginTop: 34, display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
              <Icon name="info" size={16} />
              <span className="small muted">
                {tx({
                  en: 'This article is part of a fictional airport concept. Names, routes and dates are illustrative.',
                  ar: 'هذا المقال جزء من مفهوم مطار خيالي. الأسماء والخطوط والتواريخ للتوضيح فقط.',
                })}
              </span>
            </div>
          </article>

          <aside style={{ position: 'sticky', top: 100 }}>
            <div className="panel">
              <div className="eyebrow">{t('news.related')}</div>
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/newsroom/${r.slug}`}
                  style={{ display: 'block', paddingBlock: 12, borderBottom: '1px dashed var(--line)' }}
                >
                  <span className="news-date">{formatDate(new Date(r.date), locale)}</span>
                  <strong style={{ display: 'block', marginTop: 4, fontSize: '0.94rem' }}>{tx(r.title)}</strong>
                </Link>
              ))}
              <Link to="/newsroom" className="link-arrow" style={{ marginTop: 16 }}>
                {t('news.all')}
                <Icon name="arrow" size={15} />
              </Link>
            </div>
          </aside>
        </div>
      </Section>

      <Section tight>
        <SectionHead eyebrow={t('nav.newsroom')} title={t('news.related')} />
        <div className="grid-3">
          {related.map((n, i) => (
            <Reveal key={n.slug} delay={i + 1}>
              <Link to={`/newsroom/${n.slug}`} className="card" style={{ display: 'block' }}>
                <div className="card-media" style={{ aspectRatio: '16 / 10' }}>
                  <img src={n.image} alt="" loading="lazy" />
                </div>
                <div className="card-body" style={{ padding: 18 }}>
                  <div className="card-title" style={{ fontSize: '1rem' }}>
                    {tx(n.title)}
                  </div>
                  <div className="card-sub">{tx(n.category)}</div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
