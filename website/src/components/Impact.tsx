import { home } from '../content/home';
import { SupportedLanguage } from '../utils/i18n';
import { DancheongGrid } from './Dancheong';

/** 큰 글자 한 줄 + 사실 숫자 4개(릴스의 'The Impact. Quantified' 느낌을 온말식으로). */
export function Impact({ lang }: { lang: SupportedLanguage }) {
  const t = home[lang].impact;
  return (
    <section className="section impact" aria-labelledby="impact-title">
      <div className="wrap">
        <h2 className="impact-title reveal" id="impact-title">
          <span>{t.line1}</span>
          <span className="grad">{t.line2}</span>
        </h2>
        <p className="impact-sub reveal">{t.sub}</p>
        <ul className="stats">
          {t.stats.map((stat, i) => (
            <li className="glass stat reveal" key={stat.label} style={{ transitionDelay: `${i * 80}ms` }}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <DancheongGrid className="impact-art" />
    </section>
  );
}
