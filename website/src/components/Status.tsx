import { ExternalLink } from 'lucide-react';
import { BRAND, LINKS } from '../constants/assets';
import { home } from '../content/home';
import { SupportedLanguage, translations } from '../utils/i18n';

/** 개발 현황은 세 줄만 보이고, 긴 내역은 접어 둡니다(미니멀). */
export function Status({ lang }: { lang: SupportedLanguage }) {
  const t = home[lang].status;
  const dev = translations[lang].development;
  const team = translations[lang].footer.team;
  const note = dev.specs[dev.specs.length - 1];
  const specs = dev.specs.slice(0, -1);

  return (
    <section className="section" id="development" aria-labelledby="status-title">
      <div className="wrap status-grid">
        <div>
          <h2 className="section-title" id="status-title">{t.title}</h2>
          <dl className="status-rows">
            {t.rows.map((row) => (
              <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>
            ))}
          </dl>
          <div className="hero-ctas">
            <a className="btn btn-primary" href={LINKS.steam} target="_blank" rel="noopener noreferrer">{dev.ctaSteamFollow}<ExternalLink aria-hidden="true" /></a>
            <a className="btn btn-ghost" href={LINKS.discord} target="_blank" rel="noopener noreferrer">{dev.ctaDiscordJoin}<ExternalLink aria-hidden="true" /></a>
          </div>
        </div>
        <div className="glass dev-note">
          <img src={BRAND.mark192} alt="" width={56} height={56} loading="lazy" />
          <div>
            <h3>{note.value}</h3>
            <p>{note.detail}</p>
            <p className="sign">{team}</p>
          </div>
        </div>
      </div>
      <div className="wrap">
        <details className="more">
          <summary>{t.more}</summary>
          <p className="more-lead">{dev.leadParagraph}</p>
          <dl className="specs">
            {specs.map((spec) => (
              <div className="spec" key={spec.label}>
                <dt>{spec.label}</dt>
                <dd><strong>{spec.value}</strong><p>{spec.detail}</p></dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </section>
  );
}
