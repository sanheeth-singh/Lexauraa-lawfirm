'use client';

import Image from 'next/image';
import { publicAsset } from '../lib/paths';
import { useEffect, useRef, useState } from 'react';
import { consultationModes, firm } from '../lib/site';
import { practiceAreas } from '../lib/practice-areas';
import { ChambersDetails, SectionIntro } from './site';
import { HomeIcon } from './home-icon';
import { HomeWords } from './home-words';

const modeCards = [
  { detail: 'Document review &', title: 'Face-to-Face', badge: '10:30 AM – 5:30 PM' },
  { detail: 'Out-of-town &', title: 'Remote Video', badge: 'Video Link', icon: 'videocam' },
  { detail: 'Urgent matters &', title: 'Direct Voice', badge: 'Fastest', icon: 'bolt' },
];

const formModes = [
  { ...consultationModes[1], display: 'Video Consultation' },
  { ...consultationModes[2], display: 'Normal Call' },
  { ...consultationModes[0], display: 'Meet in Office' },
];

const contactModes = [
  { value: 'In-Chambers Visit', label: 'In-Chambers Visit (Ambad Road)' },
  { value: 'Video Consultation', label: 'Video Consultation' },
  { value: 'Telephonic Brief', label: 'Telephonic Brief' },
];

export function ConsultationForm({ isContact = false, homeMode, onModeChange, nameRef }) {
  const [draft, setDraft] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = fields.get('name');
    const phone = fields.get('phone');

    if (!name.trim() || phone.replace(/\D/g, '').length < 7) {
      const input = form.elements[!name.trim() ? 'name' : 'phone'];
      input.setCustomValidity(!name.trim() ? 'Enter your name.' : 'Enter a valid phone number.');
      input.reportValidity();
      return;
    }

    const mode = isContact ? fields.get('mode') : homeMode;
    const summary = fields.get('summary').trim();
    const displayMode = isContact ? form.elements.mode.selectedOptions[0].text : formModes.find(({ label }) => label === mode).display;
    const href = consultationDraftHref({
      name, phone, mode: displayMode, area: form.elements.area.selectedOptions[0].text,
      email: fields.get('email')?.trim(), summary, isContact,
    });
    setDraft({ href, mode, displayMode });
    window.open(href, '_blank', 'noopener,noreferrer');
  }

  function resetStatus(event) {
    event.target.setCustomValidity?.('');
    setDraft(null);
  }

  return (
    <form id={isContact ? 'contact-inquiry-form' : undefined} className="consultation-form" onSubmit={handleSubmit} onChange={resetStatus}>
      {!isContact && (
        <fieldset className="home-mode-fieldset">
          <legend>Consultation Mode</legend>
          <div className="home-mode-pills">
            {formModes.map(({ label, display }) => (
              <label key={label}>
                <input type="radio" name="consultation-mode" value={label} checked={homeMode === label} onChange={() => onModeChange(label)} />
                <span>{display}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="fields">
        <label>Full Name
          <input ref={nameRef} name="name" autoComplete="name" placeholder="Enter your full name" maxLength={100} required />
        </label>
        <label>{isContact ? 'Phone / WhatsApp' : 'Phone Number'}
          <span className="home-phone-field">
            <HomeIcon name="call" size={20} />
            <input name="phone" type="tel" autoComplete="tel" placeholder="+91 98XXX XXXXX" maxLength={30} required />
          </span>
        </label>
        {isContact && (
          <>
            <label>Email
              <input name="email" type="email" autoComplete="email" placeholder="name@example.com" maxLength={160} />
            </label>
            <label>Consultation Mode
              <select name="mode" defaultValue={contactModes[0].value} required>
                {contactModes.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
          </>
        )}
        <label className="full-field">Practice Area
          <select name="area" defaultValue="" required>
            <option value="" disabled>Select a practice area</option>
            {practiceAreas.map(({ code, title }) => <option key={code} value={title}>{code} — {title}</option>)}
          </select>
        </label>
        <label className="full-field">{isContact ? 'Matter Summary' : 'Brief Matter Summary'}
          <textarea name="summary" rows={isContact ? 3 : 2} maxLength={600} placeholder={isContact ? 'Share a short overview without sensitive details.' : 'Share key dates, court or notice details, and what assistance you are seeking…'} />
        </label>
      </div>
      <div className={isContact ? 'contact-form-actions' : 'home-form-actions'}>
        <button type="submit" className="button">{isContact ? 'Submit Inquiry' : 'Request Consultation'}</button>
        {draft && (isContact || draft.mode === homeMode) && (
          <p className="form-status" role="status">
            Opening WhatsApp for <strong>{draft.displayMode}</strong>. <a href={draft.href} target="_blank" rel="noopener noreferrer">Click here if WhatsApp didn’t open</a>.
          </p>
        )}
      </div>
    </form>
  );
}

function consultationDraftHref({ name, phone, mode, area, email, summary, isContact }) {
  const lines = [
    `Hello ${firm.name},`,
    'I would like to request a consultation.',
    '',
    `*Consultation Mode:* ${mode}`,
    `*Full Name:* ${name.trim()}`,
    `*${isContact ? 'Phone / WhatsApp' : 'Phone Number'}:* ${phone.trim()}`,
  ];
  if (email) lines.push(`*Email:* ${email}`);
  lines.push(`*Practice Area:* ${area}`);
  if (summary) lines.push(`*${isContact ? 'Matter Summary' : 'Brief Matter Summary'}:* ${summary}`);
  return `${firm.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function HomeConsultation({ children }) {
  const [mode, setMode] = useState(consultationModes[1].label);
  const [visibleCard, setVisibleCard] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const rail = useRef(null);
  const nameRef = useRef(null);

  function selectMode(label) {
    setMode(label);
    if (window.location.hash !== '#consultation') window.location.hash = 'consultation';
    else document.getElementById('consultation')?.scrollIntoView();
    nameRef.current?.focus({ preventScroll: true });
  }

  function goToCard(index) {
    const track = rail.current;
    const card = track.children[(index + modeCards.length) % modeCards.length];
    const offset = card.getBoundingClientRect().left - track.getBoundingClientRect().left;
    track.scrollTo({ left: track.scrollLeft + offset - (track.clientWidth - card.offsetWidth) / 2 });
  }

  function syncCard() {
    const track = rail.current;
    const bounds = track.getBoundingClientRect();
    const center = bounds.left + bounds.width / 2;
    const distances = Array.from(track.children, (card) => {
      const { left, width } = card.getBoundingClientRect();
      return Math.abs(left + width / 2 - center);
    });
    setVisibleCard(distances.indexOf(Math.min(...distances)));
  }

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(rail.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView) return;
    const timer = window.setInterval(() => {
      const track = rail.current;
      if (window.matchMedia('(max-width: 767px) and (prefers-reduced-motion: no-preference)').matches
          && !track.matches(':hover, :focus-within') && !document.hidden) {
        goToCard(visibleCard + 1);
      }
    }, 4800);
    return () => window.clearInterval(timer);
  }, [paused, inView, visibleCard]);

  return (
    <>
      <section className="section surface-paper" id="consultation-modes">
        <div className="shell">
          <div className="home-section-heading">
            <SectionIntro eyebrow="Direct Consultation Desk" title="Quick Ways to Consult">
              Tap a format to pre-select it and book directly.
            </SectionIntro>
            <div className="mode-carousel-controls">
              <div className="carousel-dots" aria-hidden="true">
                {modeCards.map(({ title }, i) => <span key={title} className={i === visibleCard ? 'current-dot' : ''} />)}
              </div>
              <div className="home-arrows">
                <button type="button" className="icon-button" aria-label="Previous consultation mode" onClick={() => goToCard(visibleCard - 1)}><HomeIcon name="arrow_back" size={20} /></button>
                <button type="button" className="icon-button" aria-label="Next consultation mode" onClick={() => goToCard(visibleCard + 1)}><HomeIcon name="arrow_forward" size={20} /></button>
                <button type="button" className="icon-button rotation-toggle" aria-label={paused ? 'Play consultation mode rotation' : 'Pause consultation mode rotation'} onClick={() => setPaused(!paused)}>
                  <HomeIcon name={paused ? 'play_arrow' : 'pause'} size={16} />
                </button>
              </div>
            </div>
          </div>
          <div className="mode-grid" ref={rail} onScroll={syncCard} onTouchStart={() => setPaused(true)} role="region" aria-label="Consultation modes" tabIndex={0}>
            {consultationModes.map(({ label }, i) => {
              const { detail, title, badge, icon } = modeCards[i];
              return (
                <button key={label} type="button" className="mode-card" onClick={() => selectMode(label)}>
                  <span className="mode-card-top"><span className="mode-title serif">{label}</span><span className="mode-arrow"><HomeIcon name="arrow_outward" size={20} /></span></span>
                  <span className="mode-card-copy">
                    <span>{detail}</span><strong className="serif">{title}</strong>
                    <span className="mode-badge">{icon ? <HomeIcon name={icon} size={20} /> : <span className="status-dot" />}{badge}</span>
                  </span>
                  <Image src={publicAsset(`/media/mode-0${i + 1}.svg`)} alt="" width={140} height={140} />
                </button>
              );
            })}
          </div>
        </div>
      </section>
      {children}
      <section className="section" id="consultation">
        <div className="shell split consultation-split">
          <article className="dark-panel">
            <p className="eyebrow"><span className="status-dot" /> Jalna Chambers</p>
            <h2><HomeWords text="Visit or Connect in Jalna" /></h2>
            <p>Consult directly with our legal desk in Jalna or schedule a structured remote call. Contact the chambers before sharing sensitive information.</p>
            <ChambersDetails home />
            <div className="button-row">
              <a className="button button-outline" href={firm.telephone}><HomeIcon name="call" size={20} /> Direct Call</a>
              <button type="button" className="button button-outline" onClick={() => selectMode(consultationModes[1].label)}><HomeIcon name="videocam" size={20} /> Video Consultation</button>
            </div>
          </article>
          <article className="paper-panel form-panel">
            <h2><HomeWords text="Request a Consultation" /></h2>
            <p className="small-copy">Select your preferred consultation mode and share a brief outline of your matter.</p>
            <ConsultationForm homeMode={mode} onModeChange={setMode} nameRef={nameRef} />
          </article>
        </div>
      </section>
    </>
  );
}
