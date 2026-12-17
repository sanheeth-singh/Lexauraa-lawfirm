import Image from 'next/image';
import { publicAsset } from '../../lib/paths';
import Link from 'next/link';
import { HomeIcon } from '../../components/home-icon';
import { PageEffects } from '../../components/page-effects';
import { HomeWords } from '../../components/home-words';
import { HomeConsultation } from '../../components/consultation';
import { ConsultationProcess } from '../../components/consultation-process';
import { PracticeShowcase } from '../../components/practice';
import { AdvocateRoster, SectionIntro } from '../../components/site';
import './home.css';

export const metadata = { title: { absolute: 'LEXAURAA Law Firm — Jalna, Maharashtra | Clear Counsel. Steady Representation.' } };

const languages = [
  { icon: 'translate', lang: 'mr', native: 'मराठी', english: 'Marathi' },
  { icon: 'record_voice_over', lang: 'hi', native: 'हिन्दी', english: 'Hindi' },
  { icon: 'language', english: 'English' },
];

export default function HomePage() {
  return (
    <PageEffects className="home-page">
      <section className="home-hero">
        <Image className="hero-backdrop" src={publicAsset('/media/hero_chambers_bg.jpg')} alt="" fill sizes="100vw" preload />
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> LEXAURAA LAW FIRM · JALNA</p>
            <h1><HomeWords text="Clear Counsel. Steady Representation." /></h1>
            <span className="home-accent-rule" aria-hidden="true" />
            <p className="lead">Practical legal guidance and courtroom representation in Jalna across criminal defense, civil suits, family matters, and property disputes.</p>
            <div className="button-row">
              <Link className="button" href="#consultation">Schedule a Consultation</Link>
              <Link className="hero-link" href="#practice-areas"><span><HomeIcon name="arrow_forward" /></span> Explore Practice Areas</Link>
            </div>
          </div>
          <div className="hero-art">
            <Image className="hero-ring" src={publicAsset('/media/justice-ring.svg')} alt="" width={512} height={512} preload />
            <Image className="hero-statue" src={publicAsset('/media/hero_3d_justice_cutout.png')} alt="Lady Justice holding scales and a sword" width={580} height={1075} sizes="(max-width: 639px) 258px, (max-width: 1023px) 311px, 370px" preload />
          </div>
        </div>
        <div className="hero-info">
          <div className="shell hero-foot">
            <div className="hero-facts">
              <span><HomeIcon name="schedule" /> Mon–Sat · 10:30 AM – 5:30 PM</span>
              <span><HomeIcon name="gavel" /> District &amp; Sessions Court, Jalna</span>
              <span><HomeIcon name="verified_user" /> In-Office &amp; Remote Counsel</span>
            </div>
            <Link href="#consultation-modes">Scroll <HomeIcon name="south" /></Link>
          </div>
        </div>
      </section>
      <HomeConsultation>
        <section className="section" id="advocates">
          <div className="shell">
            <div className="home-section-heading">
              <SectionIntro eyebrow="Chambers Counsel" title="Advocates at LEXAURAA">
                Qualified representation before the District &amp; Sessions Court, Jalna.
              </SectionIntro>
              <Link className="button button-outline" href="/about">About Us &amp; Our Advocates <HomeIcon name="arrow_forward" /></Link>
            </div>
            <AdvocateRoster carousel />
          </div>
        </section>
        <section className="language-band" id="language-guidance" aria-label="Language Guidance">
          <div className="language-watermarks" aria-hidden="true">
            <HomeIcon name="translate" /><HomeIcon name="forum" /><HomeIcon name="language" />
            <span className="language-glyph-devanagari">अ</span><span className="language-glyph-latin">A</span>
          </div>
          <div className="shell language-grid">
            <div>
              <p className="eyebrow"><span className="status-dot" /> Multilingual Counsel</p>
              <h2><HomeWords text="Plain-language guidance on your matter, in Marathi, Hindi or English." /></h2>
            </div>
            <div className="language-pills">
              {languages.map(({ icon, lang, native, english }) => (
                <span key={english}><HomeIcon name={icon} size={14} />{native && <><span lang={lang}>{native}</span> · </>}{english}</span>
              ))}
            </div>
          </div>
        </section>
        <PracticeShowcase />
        <ConsultationProcess />
      </HomeConsultation>
    </PageEffects>
  );
}
