import { ShieldCheck } from 'lucide-react';
import { home } from '../content/home';
import { SupportedLanguage } from '../utils/i18n';

export function Trust({ lang }: { lang: SupportedLanguage }) {
  const t = home[lang].trust;
  return (
    <section className="section" aria-labelledby="trust-title">
      <div className="wrap">
        <div className="glass trust reveal">
          <h2 className="section-title" id="trust-title"><ShieldCheck aria-hidden="true" />{t.title}</h2>
          <ul className="trust-list">
            {t.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </li>
            ))}
          </ul>
          <a className="text-link" href={`privacy.html?lang=${lang}`}>{t.privacy} →</a>
        </div>
      </div>
    </section>
  );
}
