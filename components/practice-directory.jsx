'use client';

import Image from 'next/image';
import { publicAsset } from '../lib/paths';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState } from 'react';
import { practiceAreas } from '../lib/practice-areas';
import { firm } from '../lib/site';
import { PageEffects } from './page-effects';
import { HomeWords } from './home-words';
import { HomeIcon } from './home-icon';

const categories = ['All Areas', 'Court & Disputes', 'Family & Property', 'Claims & Drafting'];
const directory = [
  [1, 'Criminal', 'Regular & anticipatory bail, FIR defense, remand & trial representation.'],
  [1, 'Sec 138', 'Statutory demand notices, JMFC complaints, and recovery defense.'],
  [1, 'Civil', 'Money recovery, injunctions, contractual breach, and specific performance.'],
  [2, 'Family', 'Divorce petitions, maintenance, child custody, and domestic settlements.'],
  [2, 'Property', '7/12 extract review, title search, partition suits, and Ferfar appeals.'],
  [3, 'Consumer', 'District Consumer Commission filings, insurance & service defect claims.'],
  [3, 'Labour', 'Wrongful termination, unpaid wages, gratuity, and Labour Court matters.'],
  [3, 'MACT', 'MACT injury & fatal compensation petitions and insurance recovery.'],
  [3, 'Drafting', 'Wills, gift & partition deeds, agreements, Power of Attorney, and notices.'],
];
const modes = [
  { label: 'Video Consultation', icon: 'videocam' },
  { label: 'Normal Call', icon: 'call' },
  { label: 'Meet in Office (Jalna)', icon: 'location_on' },
];

function DirectoryCard({ area, index, compact = false, wide = false, onClick }) {
  const [, docket, description] = directory[index];
  return (
    <button
      type="button"
      className={compact ? 'directory-quick-card' : `directory-card${wide ? ' directory-card-wide' : ''}`}
      data-page-reveal={compact ? undefined : ""}
      aria-expanded={false}
      aria-controls="practice-focused-view"
      onClick={onClick}
    >
      <span className="directory-card-top mono">
        {area.code}{!compact && ` · ${docket}`}<span className="status-dot" />
      </span>
      <span className="directory-card-title">{area.title}</span>
      {!compact && <span className="directory-card-description">{description}</span>}
      <span className="directory-card-bottom">
        <span className="directory-card-pill">Documents <span aria-hidden="true">→</span></span>
        {!compact && <span className="directory-item-count mono">{area.documents.length} items</span>}
      </span>
      {!compact && <Image className="directory-card-art" src={publicAsset(`/media/practice-${area.code}.svg`)} alt="" width={112} height={112} />}
    </button>
  );
}

function PracticeAreaQuery({ setActive, setCategory, setDrawerOpen, setDraftHref }) {
  const area = useSearchParams().get('area');

  useEffect(() => {
    setActive(practiceAreas.findIndex(({ slug }) => slug === area));
    setCategory(0);
    setDrawerOpen(false);
    setDraftHref('');
  }, [area, setActive, setCategory, setDrawerOpen, setDraftHref]);

  return null;
}

export function PracticeDirectory() {
  const [category, setCategory] = useState(0);
  const [active, setActive] = useState(-1);
  const [checks, setChecks] = useState({});
  const [mode, setMode] = useState(modes[0].label);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [name, setName] = useState('');
  const [draftHref, setDraftHref] = useState('');
  const workspace = useRef(null);
  const drawerTrigger = useRef(null);
  const current = practiceAreas[active];
  const checked = checks[current?.code] ?? [];
  const message = current && [
    `Hello ${firm.name},`,
    'I would like to request a consultation.',
    '',
    `Name: ${name.trim() || '[Your Name]'}`,
    `Consultation Mode: ${mode}`,
    `Practice Area: ${current.code} — ${current.title}`,
  ].join('\n');

  function selectArea(index) {
    setActive(index);
    setDraftHref('');
    workspace.current?.focus({ preventScroll: true });
    workspace.current?.scrollIntoView({ block: 'start' });
  }

  function toggleDocument(index) {
    setChecks((previous) => {
      const documents = previous[current.code] ?? [];
      return {
        ...previous,
        [current.code]: documents.includes(index) ? documents.filter((item) => item !== index) : [...documents, index],
      };
    });
  }

  function closeDrawer() {
    setDrawerOpen(false);
    drawerTrigger.current?.focus();
  }

  function submitInquiry(event) {
    event.preventDefault();
    if (!name.trim()) {
      const input = event.currentTarget.elements.fullName;
      input.setCustomValidity('Enter your full name.');
      input.reportValidity();
      return;
    }
    const href = `${firm.whatsapp}?text=${encodeURIComponent(message)}`;
    setDraftHref(href);
    window.open(href, '_blank', 'noopener,noreferrer');
  }

  return (
    <PageEffects className="practice-directory">
      <Suspense fallback={null}>
        <PracticeAreaQuery {...{ setActive, setCategory, setDrawerOpen, setDraftHref }} />
      </Suspense>
      <section className="directory-section surface-paper">
        <div className="shell directory-intro effects-intro">
          <div>
            <p className="directory-label"><span className="status-dot" />Practice Areas &amp; Client Preparation</p>
            <h1><HomeWords text="Areas of Legal Practice" /></h1>
            <p>Select a practice area below to view the scope of representation and a practical checklist of documents to keep ready before your consultation.</p>
          </div>
          <div className="directory-pills" role="group" aria-label="Filter practice areas by category">
            {categories.map((label, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={category === index}
                onClick={() => { setCategory(index); setActive(-1); }}
              >
                {category === index && <span className="status-dot" />}{label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section ref={workspace} id="practice-workspace" className="directory-section" tabIndex={-1} aria-label="Practice area directory">
        <div className="shell">
          <div className="directory-index" hidden={Boolean(current)}>
            {practiceAreas.map((area, index) => (category === 0 || directory[index][0] === category) && (
              <DirectoryCard area={area} index={index} wide={category === 0 && index === practiceAreas.length - 1} key={area.code} onClick={() => selectArea(index)} />
            ))}
          </div>
          <div id="practice-focused-view" className="directory-focus" hidden={!current}>
            {current && <>
              <div className="row-between directory-focus-top">
                <button type="button" className="directory-back" onClick={() => {
                  workspace.current?.focus({ preventScroll: true });
                  setActive(-1);
                }}><HomeIcon name="arrow_back" size={20} />All Practice Areas</button>
                <p className="directory-label">Focused Matter Preparation</p>
              </div>
              <article className="directory-dossier">
                <span className="home-corner-ticks" aria-hidden="true" />
                <header className="directory-dossier-header">
                  <h2><span className="directory-docket-badge mono">{current.code}</span><span className="status-dot" />{current.title}</h2>
                  <span className="directory-label directory-document-badge"><HomeIcon name="folder_open" size={20} />Documents to Keep Ready</span>
                </header>
                <div className="directory-dossier-body" key={current.code}>
                  <div className="directory-scope">
                    <div>
                      <h3 className="directory-label"><span className="status-dot" />Scope of Assistance</h3>
                      <ul>{current.scope.map((item) => <li key={item}>{item}</li>)}</ul>
                    </div>
                    <aside className="directory-tip">
                      <h3 className="directory-label"><HomeIcon name="lightbulb" size={20} />Consultation Tip</h3>
                      <p>{current.tip}</p>
                    </aside>
                  </div>
                  <div className="directory-checklist">
                    <div className="row-between directory-checklist-heading">
                      <h3 className="directory-label">Checklist for Your Consultation</h3>
                      <span className="mono" aria-live="polite">{checked.length} / {current.documents.length} ready</span>
                    </div>
                    <ul aria-label="Documents to keep ready">
                      {current.documents.map((item, index) => (
                        <li key={item}>
                          <button type="button" aria-pressed={checked.includes(index)} onClick={() => toggleDocument(index)}>
                            <HomeIcon name={checked.includes(index) ? 'check_box' : 'check_box_outline_blank'} size={22} />
                            <span>{item}</span><HomeIcon name="description" size={20} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="directory-action">
                  <div className="directory-pills directory-modes" role="group" aria-label="Choose consultation mode">
                    {modes.map(({ label, icon }) => (
                      <button key={label} type="button" aria-pressed={mode === label} onClick={() => { setMode(label); setDraftHref(''); }}>
                        <HomeIcon name={icon} size={20} />{label}
                      </button>
                    ))}
                  </div>
                  <button ref={drawerTrigger} type="button" className="button" aria-expanded={drawerOpen} aria-controls="directory-drawer" onClick={() => setDrawerOpen(!drawerOpen)}>
                    Consult on This Matter <span aria-hidden="true">→</span>
                  </button>
                </div>
                <div id="directory-drawer" hidden={!drawerOpen}>
                  {drawerOpen && (
                    <form className="directory-inquiry" onSubmit={submitInquiry} onKeyDown={(event) => { if (event.key === 'Escape') closeDrawer(); }}>
                      <div className="row-between">
                        <h3 className="directory-label"><span className="status-dot" />Quick WhatsApp Consultation</h3>
                        <button type="button" className="directory-close directory-label" onClick={closeDrawer}>Close <HomeIcon name="close" size={20} /></button>
                      </div>
                      <div className="directory-inquiry-fields">
                        <div>
                          <label>What is your name?
                            <input name="fullName" autoFocus autoComplete="name" placeholder="Enter your full name" maxLength={100} required value={name} onChange={(event) => {
                              event.currentTarget.setCustomValidity('');
                              setName(event.target.value);
                              setDraftHref('');
                            }} />
                          </label>
                          <p>Your selected consultation mode and practice area are already included in the message.</p>
                        </div>
                        <div className="directory-preview">
                          <div className="row-between"><span className="directory-label">Message Preview</span><span className="mono">{firm.phone}</span></div>
                          <p>{message}</p>
                        </div>
                      </div>
                      <div className="directory-submit">
                        <button type="submit" className="button"><HomeIcon name="chat" size={22} /> Continue to WhatsApp <span aria-hidden="true">→</span></button>
                        {draftHref && <p className="form-status" role="status">Opening WhatsApp. <a href={draftHref} target="_blank" rel="noopener noreferrer">Click here if WhatsApp didn’t open</a>.</p>}
                      </div>
                    </form>
                  )}
                </div>
              </article>
              <div className="directory-quick-switch">
                <div className="row-between">
                  <h3 className="directory-label"><span className="status-dot" />Quick Switch · Other Practice Areas</h3>
                  <p>Click any card to view its documents</p>
                </div>
                <div>
                  {practiceAreas.map((area, index) => index !== active && (
                    <DirectoryCard key={area.code} compact area={area} index={index} onClick={() => selectArea(index)} />
                  ))}
                </div>
              </div>
            </>}
          </div>
        </div>
      </section>

      <section className="directory-section directory-guidance">
        <div className="shell" data-page-reveal="">
          <div className="directory-guidance-copy">
            <span><HomeIcon name="fact_check" size={24} /></span>
            <div>
              <h2 className="directory-label">Documentation Guidance</h2>
              <p>Missing a document? You can still book an initial call or video consultation. Our advocates can guide you on how to obtain certified copies or proceed step by step.</p>
            </div>
          </div>
          <div className="button-row">
            <Link className="button" href="/#consultation"><HomeIcon name="videocam" size={20} />Schedule Video Consultation</Link>
            <Link className="button button-outline" href="/#consultation"><HomeIcon name="call" size={20} />Call Office</Link>
            <Link className="button button-outline" href="/contact"><HomeIcon name="location_on" size={20} />Visit Jalna Office</Link>
          </div>
        </div>
      </section>
    </PageEffects>
  );
}
