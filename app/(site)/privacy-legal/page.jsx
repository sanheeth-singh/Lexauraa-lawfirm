import { PageEffects } from '../../../components/page-effects';
import { HomeWords } from '../../../components/home-words';
import Link from 'next/link';
import { LegalIndex } from '../../../components/legal-index';
import { firm } from '../../../lib/site';
import '../home.css';
import './privacy-legal.css';

export const metadata = {
  title: 'Privacy & Legal',
  description: 'Read the LEXAURAA Law Firm website disclaimer, privacy information, and terms of use.',
};

const clauses = [
  {
    number: '01', anchor: 'bar-council-disclaimer', indexLabel: 'Bar Council Disclaimer', category: 'Regulatory Notice',
    title: 'Bar Council of India Rule 36 Disclaimer',
    content: <>
      <p>{firm.name} provides this website for general information. By using it, you acknowledge that you sought this information of your own accord. The information on this site does not constitute solicitation, advertisement, or an invitation to engage the firm.</p>
      <p>Practice-area descriptions, advocate profiles, and document checklists help visitors understand our work and prepare for inquiries about court procedures in Jalna, Maharashtra.</p>
    </>,
  },
  {
    number: '02', anchor: 'advocate-client-relationship', indexLabel: 'No Advocate-Client Relationship', category: 'Engagement Terms',
    title: 'No Automatic Advocate-Client Relationship',
    content: <>
      <p>Visiting this site, submitting an inquiry, or starting a phone or WhatsApp conversation does not establish an advocate-client relationship with {firm.name}.</p>
      <p>Representation begins after the firm reviews potential conflicts, agrees to the scope and terms with you, and accepts a written engagement or <em>Vakalatnama</em>, as applicable.</p>
    </>,
  },
  {
    number: '03', anchor: 'privacy', indexLabel: 'Privacy & Confidentiality Policy', category: 'Data Protection',
    title: 'Privacy & Client Data Confidentiality',
    content: <>
      <p>The consultation forms assemble a draft in your browser using the details you enter. When you continue to WhatsApp, those details are included in a link so you can review and send the draft there. This website does not store the form submission in a database.</p>
      <aside className="legal-safeguards">
        <h3 className="legal-label">How We Safeguard Your Information</h3>
        <ul>
          <li>Keep your initial inquiry brief. Ask our chambers how to share sensitive information or documents securely.</li>
          <li>WhatsApp and the Google Maps embed handle information under their own privacy policies.</li>
          <li>To request a correction or removal of information you have shared with the firm, <a href="#section-05">contact the chambers desk</a>.</li>
        </ul>
      </aside>
    </>,
  },
  {
    number: '04', anchor: 'terms', indexLabel: 'Terms of Use', category: 'Website Governance',
    title: 'Terms of Use & Informational Nature',
    content: <>
      <p>Practice descriptions and document checklists provide general information about matters handled in Jalna. Ask an advocate about the requirements and deadlines for your specific matter before acting.</p>
      <p>Contact the firm for permission to reproduce LEXAURAA branding or original site materials for commercial use.</p>
    </>,
  },
  {
    number: '05', anchor: 'correspondence', indexLabel: 'Data & Grievance Contact', category: 'Grievance & Records',
    title: 'Correspondence & Data Requests',
    content: <>
      <p>For questions about this website or its privacy policy, or to request a correction or removal of preliminary inquiry information, contact our chambers directly.</p>
      <div className="legal-contacts">
        <div>
          <h3 className="legal-label">Chambers Address</h3>
          <address>{firm.name}<br />{firm.address}</address>
        </div>
        <div>
          <h3 className="legal-label">Direct Desk</h3>
          <p>Phone / WhatsApp: <a href={firm.telephone}>{firm.phone}</a></p>
          <p>Email: <a href={`mailto:${firm.email}`}>{firm.email}</a></p>
          <Link className="button" href="/contact">Visit Contact Page <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </>,
  },
];

export default function PrivacyLegalPage() {
  return (
    <PageEffects className="legal-page">
      <section className="legal-section surface-paper">
        <div className="shell legal-intro effects-intro">
          <div>
            <nav className="mono" aria-label="Breadcrumb">
              <span className="status-dot" /><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Privacy &amp; Legal Info</span>
            </nav>
            <h1><HomeWords text="Bar Council Disclaimer, Privacy Policy & Terms of Use" /></h1>
            <p>Regulatory disclosures, client confidentiality standards, and terms governing the use of {firm.name}’s informational website.</p>
          </div>
          <p className="legal-notice-badge mono"><span className="status-dot" />BCI Rule 36 Notice · Updated 2026</p>
        </div>
      </section>
      <section className="legal-section" aria-label="Website legal information">
        <div className="shell legal-document">
          <aside className="legal-sidebar">
            <LegalIndex clauses={clauses.map(({ number, anchor, indexLabel }) => ({ number, anchor, label: indexLabel }))} />
            <div className="legal-jurisdiction" data-page-reveal="">
              <h2 className="legal-label">Statutory Jurisdiction</h2>
              <p>Our chambers are based in Jalna, Maharashtra, India. Contact the chambers desk with questions about the applicable jurisdiction for your matter.</p>
              <Link href="/contact">Contact Chambers Desk <span aria-hidden="true">→</span></Link>
            </div>
          </aside>
          <div className="legal-document-brief">
            {clauses.map(({ number, anchor, category, title, content }) => (
              <article data-page-reveal="words" id={`section-${number}`} key={number}>
                <span id={anchor} className="legal-anchor-alias" />
                <div className="legal-clause-label"><span className="mono">Section {number}</span><span className="legal-label">{category}</span></div>
                <h2><HomeWords text={number + ". " + title} /></h2>
                <div className="legal-clause-content">{content}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageEffects>
  );
}
