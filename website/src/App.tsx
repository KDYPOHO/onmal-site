import { useEffect, useState } from 'react';
import { SupportedLanguage, translations } from './utils/i18n';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Points } from './components/Points';
import { Impact } from './components/Impact';
import { Steps } from './components/Steps';
import { Screens } from './components/Screens';
import { Video } from './components/Video';
import { Trust } from './components/Trust';
import { Status } from './components/Status';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';

function initialLanguage(): SupportedLanguage {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (fromUrl === 'en' || fromUrl === 'ko') return fromUrl;
    const saved = localStorage.getItem('onmal-lang');
    if (saved === 'en' || saved === 'ko') return saved;
  } catch {
    /* Storage can be unavailable in private browsing. */
  }
  return 'ko';
}

export default function App() {
  const [lang, setLang] = useState<SupportedLanguage>(initialLanguage);

  useEffect(() => {
    document.title = translations[lang].siteTitle;
    document.documentElement.lang = lang;
    // Shared with the preserved legal pages.
    try { localStorage.setItem('onmal-lang', lang); } catch { /* ignore */ }
  }, [lang]);

  // 스크롤하면 구역이 살짝 떠오릅니다. 움직임 줄이기 설정이면 바로 보입니다.
  useEffect(() => {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [lang]);

  return (
    <>
      <a className="skip-link" href="#main">{translations[lang].nav.skip}</a>
      <Header lang={lang} onChangeLanguage={setLang} />
      <main id="main" tabIndex={-1}>
        <Hero lang={lang} />
        <Points lang={lang} />
        <Impact lang={lang} />
        <Steps lang={lang} />
        <Screens lang={lang} />
        <Video lang={lang} />
        <Trust lang={lang} />
        <Status lang={lang} />
        <Faq lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
