import { PageEffects } from '../../../components/page-effects';
import { HomeWords } from '../../../components/home-words';
import Link from 'next/link';
import { ConsultationForm } from '../../../components/consultation';
import { HomeIcon } from '../../../components/home-icon';
import { firm } from '../../../lib/site';
import '../home.css';
import './contact.css';

export const metadata = {
  title: 'Contact & Chambers',
  description: 'Find the LEXAURAA Law Firm chambers in Jalna, get directions, or request a consultation.',
};

const questions = [
  ['Are consultations available on Saturdays?', 'Yes. Our Ambad Road chambers are open Monday through Saturday from 10:30 AM to 5:30 PM. Contact the chambers to confirm Saturday appointment availability.'],
  ['Should I schedule prior to visiting Ambad Road?', `Yes. Call or send a WhatsApp message to ${firm.phone} so the chambers can confirm when an advocate is available between court hearings.`],
  ['What documents should I bring initially?', <>Bring any notices, FIR copies, agreements, or 7/12 extracts you currently hold. You can also view tailored checklists on our <Link href="/practice-areas">Practice Areas</Link> page.</>],
  ['Is my inquiry protected by confidentiality?', <>Keep your initial message brief and ask the chambers how to share sensitive records securely. See <Link href="/privacy-legal#privacy">Privacy &amp; Legal</Link> for how the site handles inquiries.</>],
];

function ContactHeading({ label, title, children }) {
  return (
    <header className="contact-panel-heading">
      <p className="contact-label"><span className="status-dot" />{label}</p>
      <h2><HomeWords text={title} /></h2>
      {children && <p>{children}</p>}
    </header>
  );
}

export default function ContactPage() {
  return (
    <PageEffects className="contact-page">
      <section className="contact-section surface-paper">
        <div className="shell contact-intro effects-intro">
          <div>
            <nav className="mono" aria-label="Breadcrumb"><span className="status-dot" /><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Contact</span></nav>
            <h1><HomeWords text="Visit Our Chambers in Jalna or Reach Out Directly" /></h1>
            <p>Schedule an in-chambers meeting on Ambad Road, a video consultation, or a direct telephone consultation with our legal desk.</p>
          </div>
          <p className="contact-hours-badge mono"><span className="status-dot" />Open Mon–Sat · 10:30 AM – 5:30 PM</p>
        </div>
      </section>
      <section className="contact-section" aria-label="Chambers details and directions">
        <div className="shell contact-directory-grid">
          <article className="contact-panel contact-directory-panel" data-page-reveal="">
            <header className="row-between">
              <h2 className="contact-label"><span className="status-dot" />Chambers Directory</h2>
              <span className="mono">Jalna 431213</span>
            </header>
            <dl className="contact-directory-list">
              <div>
                <HomeIcon name="location_on" size={24} />
                <dt className="contact-label">Chambers Address</dt>
                <dd><address>{firm.address}</address><p>Landmark: Directly opposite Jangade Petrol Pump on Ambad Road, Jalna.</p></dd>
              </div>
              <div>
                <HomeIcon name="schedule" size={24} />
                <dt className="contact-label">Operating Hours</dt>
                <dd>Monday – Saturday, 10:30 AM – 5:30 PM<p>Open Monday through Saturday. Schedule ahead for a detailed deed or case file review.</p></dd>
              </div>
              <div>
                <HomeIcon name="call" size={24} />
                <dt className="contact-label">Phone &amp; WhatsApp</dt>
                <dd>
                  <p className="contact-phone-number">{firm.phone}</p>
                  <div className="button-row">
                    <a className="button" href={firm.telephone}><HomeIcon name="call" size={20} />Call Now</a>
                    <a className="button button-outline" href={firm.whatsapp} target="_blank" rel="noopener noreferrer"><HomeIcon name="chat" size={20} />WhatsApp</a>
                  </div>
                </dd>
              </div>
              <div>
                <HomeIcon name="mail" size={24} />
                <dt className="contact-label">Official Email</dt>
                <dd><a href={`mailto:${firm.email}`}>{firm.email}</a></dd>
              </div>
            </dl>
          </article>
          <div className="contact-map-panel" data-page-reveal="">
            <div className="contact-map-frame">
              <iframe title="LEXAURAA Law Firm Location Map — Ambad Road, Jalna" src={firm.mapEmbed} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            </div>
            <div className="contact-map-actions">
              <p>Accessible from Jalna District &amp; Sessions Court</p>
              <a href={firm.directions} target="_blank" rel="noopener noreferrer" className="button">Open Directions in Google Maps <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </section>
      <section className="contact-section surface-paper" id="inquiry-form">
        <div className="shell contact-inquiry-grid">
          <article className="contact-panel contact-inquiry-panel" data-page-reveal="">
            <ContactHeading label="Confidential Correspondence" title="Send a Consultation Inquiry">
              Share your preferred consultation mode and a brief outline of your matter. Our chambers desk will confirm availability.
            </ContactHeading>
            <ConsultationForm isContact />
          </article>
          <article className="contact-panel contact-faq" data-page-reveal="">
            <ContactHeading label="Chambers FAQ" title="Before Your Visit" />
            <div>
              {questions.map(([question, answer]) => (
                <section key={question}><h3>{question}</h3><p>{answer}</p></section>
              ))}
            </div>
          </article>
        </div>
      </section>
    </PageEffects>
  );
}
