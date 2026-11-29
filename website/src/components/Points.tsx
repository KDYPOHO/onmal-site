import { home } from '../content/home';
import { SupportedLanguage } from '../utils/i18n';
import { GeoIcon } from './Dancheong';

export function Points({ lang }: { lang: SupportedLanguage }) {
  const t = home[lang].points;
  return (
    <section className="section" id="features" aria-labelledby="points-title">
      <div className="wrap">
        <h2 className="section-title" id="points-title">{t.title}</h2>
        <ul className="points">
          {t.items.map((item, i) => (
            <li className="glass point reveal" key={item.title}>
              <GeoIcon index={i} />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </li>
          ))}
        </ul>
        <p className="fine">{t.note}</p>
      </div>
    </section>
  );
}
