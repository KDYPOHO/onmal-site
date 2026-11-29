import { home } from '../content/home';
import { SupportedLanguage, translations } from '../utils/i18n';

/** 한지 바탕 띠: 세 단계 + 이름의 뜻. 어두운 화면 사이에서 리듬을 줍니다. */
export function Steps({ lang }: { lang: SupportedLanguage }) {
  const t = home[lang].steps;
  const name = translations[lang].nameBand;
  return (
    <section className="hanji" id="how-it-works" aria-labelledby="steps-title">
      <div className="wrap">
        <h2 className="section-title" id="steps-title">{t.title}</h2>
        <ol className="steps">
          {t.items.map((step, i) => (
            <li className="reveal" key={step.title}>
              <span className="step-num" aria-hidden="true">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
        <div className="name-line">
          <h3 className="sr-only">{t.nameLabel}</h3>
          <p className="name-glyphs" lang="ko" aria-hidden="true"><b>온</b><b>말</b></p>
          <p className="name-text">
            <span className="name-sentence">{name.sentence.replace('\n', ' ')}</span>
            <span className="name-gloss">온 · {name.onGloss}　말 · {name.malGloss}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
