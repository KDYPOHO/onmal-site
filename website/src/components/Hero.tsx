import { useEffect, useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { LINKS } from '../constants/assets';
import { home } from '../content/home';
import { SupportedLanguage } from '../utils/i18n';
import { DancheongGrid } from './Dancheong';

/**
 * 첫 화면: 핵심 한 줄 + Playtest 버튼만 크게(미니멀),
 * 오른쪽엔 단청 기하 무늬 위에 유리 자막 카드가 떠 있고, 예시 자막이 천천히 바뀝니다.
 */
export function Hero({ lang }: { lang: SupportedLanguage }) {
  const t = home[lang].hero;
  const chips = home[lang].chips;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % t.demo.length), 3600);
    return () => window.clearInterval(id);
  }, [t.demo.length]);

  const line = t.demo[index % t.demo.length];
  const previous = t.demo[(index + t.demo.length - 1) % t.demo.length];

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="badge"><span className="badge-dot" aria-hidden="true" />{t.badge}</p>
          <h1 id="hero-title">
            <span className="h-line">{t.lead}</span>
            <span className="h-line grad">{t.before}{t.mark}{t.after}</span>
          </h1>
          <p className="hero-sub">{t.sub}</p>
          <div className="hero-ctas">
            <a className="btn btn-primary btn-lg" href={LINKS.steam} target="_blank" rel="noopener noreferrer">
              {t.ctaSteam}<ExternalLink aria-hidden="true" />
            </a>
            <a className="btn btn-ghost btn-lg" href="#video">
              <Play aria-hidden="true" />{t.ctaVideo}
            </a>
          </div>
          <ul className="hero-meta">
            {t.meta.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>

        <figure className="hero-art">
          <div className="hero-glow" aria-hidden="true" />
          <DancheongGrid className="hero-grid-art" />
          <ul className="chips" aria-hidden="true">
            {chips.map((chip, i) => <li className={`glass chip chip-${i + 1}`} key={chip}>{chip}</li>)}
          </ul>
          <div className="glass demo-card" role="group" aria-label={t.demoLabel}>
            <div className="demo-head">
              <span className="demo-live" aria-hidden="true" />
              <span>{t.demoLabel}</span>
            </div>
            <div className="demo-prev" aria-hidden="true">
              <span className={`spk spk-${previous.speaker}`} />
              <span>{previous.caption}</span>
            </div>
            <div className="demo-now" key={index} aria-live="off">
              <p className="demo-heard">
                <span className="tag">{t.heardTag}</span>
                <span lang={lang === 'ko' ? 'en' : 'ko'}>{line.heard}</span>
              </p>
              <p className="demo-caption">
                <span className={`spk spk-${line.speaker}`} aria-hidden="true" />
                <span className="demo-name">{line.name}</span>
                <span>{line.caption}</span>
              </p>
            </div>
          </div>
          <figcaption>{t.demoNote}</figcaption>
        </figure>
      </div>
    </section>
  );
}
