'use client';

import Image from 'next/image';
import { publicAsset } from '../lib/paths';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { consultationSteps } from '../lib/site';
import { SectionIntro } from './site';
import { HomeIcon } from './home-icon';

const stepLabels = ['Basics', 'Talk', 'Options', 'Proceed'];
const stepStages = ['Initial Inquiry', 'Discussion', 'Clarity', 'Engagement'];
const stepTags = [
  ['Call', 'Online', 'Brief'],
  ['In-Office', 'Remote', 'Papers'],
  ['Process', 'Fees', 'Language'],
  ['Scope', 'Terms', 'Action'],
];
const stepNotes = [
  'For your first call, share a brief outline of your matter with the chambers desk.',
  'Bring the documents you already have.',
  'Take time to consider the next steps.',
  'Work begins after you agree to the written terms.',
];

export function ConsultationProcess() {
  const [selected, setSelected] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const process = useRef(null);
  const step = consultationSteps[selected];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(process.current);
    return () => observer.disconnect();
  }, []);

  function move(direction) {
    setSelected((index) => (index + direction + consultationSteps.length) % consultationSteps.length);
  }

  return (
    <section className="section surface-paper" id="how-we-work" ref={process}>
      <div className="shell">
        <div className="home-section-heading">
          <SectionIntro title="How a Consultation Works">Four clear steps from your first call or inquiry to agreeing on next steps.</SectionIntro>
          <div className="process-controls">
            <span className="mono counter-chip"><span className="status-dot" /> STEP 0{selected + 1} OF 04</span>
            <div className="home-arrows">
              <button type="button" className="icon-button" aria-label="Previous consultation step" onClick={() => move(-1)}><HomeIcon name="arrow_back" size={20} /></button>
              <button type="button" className="icon-button" aria-label="Next consultation step" onClick={() => move(1)}><HomeIcon name="arrow_forward" size={20} /></button>
              <button type="button" className="icon-button rotation-toggle" aria-label={paused ? 'Play consultation steps' : 'Pause consultation steps'} onClick={() => setPaused(!paused)}>
                <HomeIcon name={paused ? 'play_arrow' : 'pause'} size={16} />
              </button>
            </div>
          </div>
        </div>
        <div className="home-process">
          <div className="process-track" style={{ '--step-progress': `${(selected + 1) * 25}%` }} role="group" aria-label="Consultation steps">
            {consultationSteps.map(({ title, description }, index) => (
              <button key={title} type="button" className="step-card" aria-label={title} aria-pressed={index === selected} data-complete={index < selected} onClick={() => setSelected(index)}>
                <span className="mono docket"><span className="track-step-prefix">STEP </span>0{index + 1}</span>
                <span className="step-full-label">{title}</span>
                <span className="step-short-label">{stepLabels[index]}</span>
                <span className="step-card-description">{description}</span>
                <Image className="desktop-step-art" src={publicAsset(`/media/step-0${index + 1}.svg`)} alt="" width={80} height={80} />
                <Image className="mobile-step-art" src={publicAsset(`/media/badge-0${index + 1}.svg`)} alt="" width={40} height={40} />
              </button>
            ))}
          </div>
          <div className="step-detail dark-panel" data-playing={inView && !paused}>
            <span className="home-corner-ticks" aria-hidden="true" />
            <svg key={selected} className="step-watermark" viewBox="0 0 260 200" aria-hidden="true">
              <text x="250" y="185" textAnchor="end">0{selected + 1}</text>
            </svg>
            <div className="step-docket mono"><span><span className="status-dot" /> Stage 0{selected + 1} · {stepStages[selected]}</span><span>0{selected + 1} / 04</span></div>
            <div className="step-body" key={selected}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <ul>{step.topics.map((topic, i) => <li key={topic}><span className="mono">{stepTags[selected][i]}</span>{topic}</li>)}</ul>
            </div>
            <div className="step-footer">
              <p>{stepNotes[selected]}</p>
              <div className="button-row">
                <Link className="button button-outline" href="/contact">Contact &amp; Chambers <HomeIcon name="arrow_outward" size={20} /></Link>
                <Link className="button button-cream" href="#consultation">Start With Step 01 <HomeIcon name="arrow_forward" size={20} /></Link>
              </div>
            </div>
            <div className="step-timer" aria-hidden="true"><span key={selected} onAnimationEnd={() => move(1)} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
