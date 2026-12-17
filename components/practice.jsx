'use client';

import Image from 'next/image';
import { publicAsset } from '../lib/paths';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { practiceAreas } from '../lib/practice-areas';
import { SectionIntro } from './site';
import { HomeIcon } from './home-icon';

const showcaseDockets = ['Criminal', 'Sec 138', 'Civil', 'Family', 'Property', 'Consumer', 'Labour', 'MACT', 'Drafting'];

function PracticeCard({ area, active, compact, showcase, onClick }) {
  return (
    <button
      type="button"
      className={`practice-card${active ? ' practice-active' : ''}${compact ? ' practice-compact' : ''}`}
      aria-pressed={active}
      onClick={onClick}
    >
      <span className="mono docket">{area.code}{showcase && ` · ${showcaseDockets[Number(area.code) - 1]}`}</span>
      <span className="practice-title">{compact ? area.shortTitle : area.title}</span>
      {showcase && <span className="practice-card-chip">View Brief <span aria-hidden="true">→</span></span>}
      <Image src={publicAsset(`/media/practice-${area.code}.svg`)} alt="" width={80} height={80} />
    </button>
  );
}

export function PracticeShowcase() {
  const [selected, setSelected] = useState(0);
  const rail = useRef(null);
  const current = practiceAreas[selected];

  function select(index) {
    const next = (index + practiceAreas.length) % practiceAreas.length;
    setSelected(next);
    if (window.matchMedia('(max-width: 1023px)').matches) {
      const track = rail.current;
      const card = track.children[next];
      track.scrollTo({ left: track.scrollLeft + card.getBoundingClientRect().left - track.getBoundingClientRect().left });
    }
  }

  return (
    <section id="practice-areas" className="section">
      <div className="shell">
        <div className="home-section-heading">
          <SectionIntro title="Areas of Practice">Focused representation across nine core legal matters in Jalna courts and tribunals.</SectionIntro>
          <div className="practice-controls">
            <span className="mono counter-chip" aria-live="polite"><span className="status-dot" /> {current.code} / 09</span>
            <span className="practice-progress" aria-hidden="true"><span style={{ width: `${(selected + 1) / practiceAreas.length * 100}%` }} /></span>
            <span className="home-arrows">
              <button type="button" className="icon-button" aria-label="Previous practice area" onClick={() => select(selected - 1)}><HomeIcon name="arrow_back" size={20} /></button>
              <button type="button" className="icon-button" aria-label="Next practice area" onClick={() => select(selected + 1)}><HomeIcon name="arrow_forward" size={20} /></button>
            </span>
          </div>
        </div>
        <div className="showcase">
          <div className="practice-grid showcase-grid" ref={rail} role="region" tabIndex={0} aria-label="Select a practice area">
            {practiceAreas.map((area, index) => (
              <PracticeCard key={area.code} area={area} compact showcase active={selected === index} onClick={() => select(index)} />
            ))}
          </div>
          <div className="practice-brief">
            <div className="home-brief-photo"><Image src={publicAsset(current.photo)} alt="" fill sizes="(max-width: 1023px) 45vw, 230px" /></div>
            <span className="home-corner-ticks" aria-hidden="true" />
            <div className="brief-copy" key={current.code}>
              <div className="home-brief-intro"><h3>{current.title}</h3><p>{current.summary}</p></div>
              <div className="home-brief-scope">
                <span className="eyebrow">Key Matters Handled</span>
                <ul>{current.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <Link className="button" href="/practice-areas">Explore All Practice Areas <HomeIcon name="arrow_forward" size={20} /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
