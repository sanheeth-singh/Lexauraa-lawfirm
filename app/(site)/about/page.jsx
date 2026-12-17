import { PageEffects } from '../../../components/page-effects';
import { HomeWords } from '../../../components/home-words';
import Link from 'next/link';
import { HomeIcon } from '../../../components/home-icon';
import { AdvocateRoster } from '../../../components/site';
import { firm } from '../../../lib/site';
import '../home.css';
import './about.css';

export const metadata = { title: 'About Us', description: 'Meet the advocates at LEXAURAA Law Firm and learn about our practice in Jalna.' };

const jurisdictions = [
  'District & Sessions Court, Jalna',
  'Civil Judge Senior & Junior Division',
  'Family Court, Jalna',
  'Revenue & Tehsildar Authorities',
];

const values = [
  { icon: 'lock', title: 'Strict Client Confidentiality', copy: 'We handle inquiries, documents, and consultations with care. Ask the chambers how to share sensitive records securely.' },
  { icon: 'description', title: 'Diligent Case Preparation', copy: 'Effective courtroom advocacy begins before the first hearing, through verified evidence chains, accurate chronologies, and evidence-led pleadings.' },
  { icon: 'gavel', title: 'Clear Procedural Counsel', copy: 'We communicate statutory timelines, court stages, and fee structures transparently in Marathi, Hindi, or English.' },
];

function AboutSectionHeading({ label, title }) {
  return (
    <div className="about-section-heading" data-page-reveal="">
      <p className="about-label"><span className="status-dot" />{label}</p>
      <h2><HomeWords text={title} /></h2>
    </div>
  );
}

export default function AboutPage() {
  return (
    <PageEffects className="about-page">
      <section className="section surface-paper">
        <div className="shell">
          <div className="about-intro effects-intro">
            <nav className="mono" aria-label="Breadcrumb">
              <span className="status-dot" /><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">About Us</span>
            </nav>
            <h1><HomeWords text="Principled Legal Representation Rooted in Jalna" /></h1>
            <p>A dedicated litigation and legal advisory chambers established in Jalna, Maharashtra, representing individuals, families, and businesses across District, Civil, Family, and Revenue Courts.</p>
          </div>
        </div>
      </section>
      <section className="section" aria-label="Practice story and jurisdiction">
        <div className="shell about-story">
          <aside className="about-jurisdiction" data-page-reveal="">
            <div className="about-panel-top">
              <h2 className="about-label"><span className="status-dot" />Jurisdiction &amp; Chambers</h2>
              <span className="mono">JALNA, MH</span>
            </div>
            <div>
              <h3 className="about-label">Primary Courts &amp; Forums</h3>
              <ul>{jurisdictions.map((court) => <li key={court}>{court}</li>)}</ul>
            </div>
            <dl className="about-details">
              <div><dt className="about-label">Counsel Languages</dt><dd>Marathi, Hindi, English</dd></div>
              <div><dt className="about-label">Chambers Hours</dt><dd className="mono">Mon–Sat · 10:30–5:30</dd></div>
            </dl>
          </aside>
          <article className="about-narrative" data-page-reveal="">
            <p className="about-label"><span className="status-dot" />Our Practice Story</p>
            <h2>A Disciplined Legal Practice Built on Integrity &amp; Thorough Preparation</h2>
            <p>LEXAURAA Law Firm was established in Jalna to bring structured research, disciplined pleading, and plain-spoken guidance to every matter, whether an urgent bail application, a long-pending land partition dispute, or a sensitive family court petition.</p>
            <p>Our chambers combine deep statutory preparation with practical courtroom experience across Jalna’s trial and revenue forums. Clients are briefed clearly on procedural timelines, evidentiary requirements, and fee structures in Marathi, Hindi, or English before any formal step is filed.</p>
            <dl className="about-facts">
              <div><dt className="mono">4 Core Pillars</dt><dd>Criminal, Civil, Family &amp; Property</dd></div>
              <div><dt className="mono">6-Day Availability</dt><dd>In-Chambers, Video &amp; Phone Briefs</dd></div>
            </dl>
          </article>
        </div>
      </section>
      <section className="section surface-paper" id="advocates">
        <div className="shell">
          <AboutSectionHeading label="Advocate Roster" title="Counsel Representing the Firm" />
          <AdvocateRoster />
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <AboutSectionHeading label="Institutional Pillars" title="Firm Values" />
          <div className="about-values">
            {values.map(({ icon, title, copy }, index) => (
              <article key={title} className="about-value" data-page-reveal="">
                <div className="about-panel-top"><span className="mono"><span className="status-dot" />0{index + 1}</span><HomeIcon name={icon} size={24} /></div>
                <h3>{title}</h3><p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section" id="chambers-cta">
        <div className="shell about-chambers" data-page-reveal="">
          <div>
            <p className="about-label">Chambers in Jalna</p>
            <h2>{firm.address}</h2>
            <p>Open Mon–Sat, 10:30 AM – 5:30 PM · Phone / WhatsApp: <a href={firm.telephone}>{firm.phone}</a> · <a href={`mailto:${firm.email}`}>{firm.email}</a></p>
          </div>
          <div className="button-row">
            <Link className="button" href="/practice-areas">Explore All Practice Areas <span aria-hidden="true">→</span></Link>
            <Link className="button button-outline" href="/contact">Visit Chambers in Jalna <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </PageEffects>
  );
}
