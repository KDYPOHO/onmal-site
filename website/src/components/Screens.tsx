import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { SCREENSHOTS, SHOT_SIZES } from '../constants/assets';
import { home } from '../content/home';
import { SupportedLanguage } from '../utils/i18n';
import { Viewer } from './Viewer';

const IDS = [1, 2, 3, 4];

export function Screens({ lang }: { lang: SupportedLanguage }) {
  const t = home[lang].screens;
  const [active, setActive] = useState(1);
  const [open, setOpen] = useState(false);
  const shot = SCREENSHOTS.find((s) => s.id === active) ?? SCREENSHOTS[0];
  const size = SHOT_SIZES[shot.id];
  const ko = lang === 'ko';

  return (
    <section className="section" id="screenshots" aria-labelledby="screens-title">
      <div className="wrap">
        <div className="screens-head">
          <h2 className="section-title" id="screens-title">{t.title}</h2>
          <div className="tabs" role="group" aria-label={t.title}>
            {IDS.map((id, i) => (
              <button type="button" key={id} aria-pressed={active === id} onClick={() => setActive(id)}>{t.tabs[i]}</button>
            ))}
          </div>
        </div>
        <div className="glass screen-stage reveal">
          <button type="button" className="screen-frame" onClick={() => setOpen(true)}>
            <img src={shot.url} alt={ko ? shot.altKo : shot.altEn} width={size.width} height={size.height} loading="lazy" decoding="async" />
            <span className="zoom-hint"><Maximize2 aria-hidden="true" />{t.open}</span>
          </button>
          <p className="screen-desc">{ko ? shot.descKo : shot.descEn}</p>
        </div>
        <p className="fine">{t.note}</p>
      </div>
      <Viewer open={open} title={ko ? shot.titleKo : shot.titleEn} closeLabel={t.close} onClose={() => setOpen(false)}>
        <div className="viewer-body">
          <img src={shot.url} alt={ko ? shot.altKo : shot.altEn} width={size.width} height={size.height} />
        </div>
      </Viewer>
    </section>
  );
}
