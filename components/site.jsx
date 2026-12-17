import Image from 'next/image';
import { publicAsset } from '../lib/paths';
import Link from 'next/link';
import { Clock3, Mail, MapPin, Phone } from 'lucide-react';
import { advocates, firm, navigation } from '../lib/site';
import { HomeIcon } from './home-icon';
import { HomeWords } from './home-words';

export function SectionIntro({ eyebrow, title, children }) {
  return (
    <div className="section-intro">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2><HomeWords text={title} /></h2>
      {children && <p className="lead">{children}</p>}
    </div>
  );
}

const advocateQualifications = {
  'Adv. Raghavendra Deshmukh': [
    'LL.M. (Criminal Law) – Savitribai Phule Pune University, 2016',
    'B.A., LL.B. (Hons.) – ILS Law College, Pune, 2014',
  ],
  'Adv. Siddharth Kulkarni': [
    'LL.M. (Commercial Law) – Dr. B.A.M.U., Chhatrapati Sambhajinagar, 2012',
    'B.S.L., LL.B. – Shankarrao Chavan Law College, Pune, 2010',
  ],
  'Adv. Vikramaditya Patil': [
    'LL.M. (Civil & Property Law) – University of Mumbai, 2019',
    'B.B.A., LL.B. – Symbiosis Law School, Pune, 2017',
  ],
};

export function AdvocateRoster({ carousel = false }) {
  return (
    <div className={carousel ? 'home-advocates' : 'about-advocates'} role={carousel ? 'region' : undefined} aria-label={carousel ? 'Advocate profiles' : undefined} tabIndex={carousel ? 0 : undefined}>
      {advocates.map((advocate) => {
        const nameParts = advocate.name.split(' ');
        const surname = nameParts.pop();
        return (
          <article key={advocate.name} className="home-advocate">
            <div className="portrait-spheres" aria-hidden="true" />
            <span className="eyebrow portrait-brand">LEXAURAA</span>
            <div className="home-advocate-copy">
              <HomeIcon name="balance" size={24} />
              <h3>{nameParts.join(' ')} <span>{surname}</span></h3>
              <ul>{advocateQualifications[advocate.name]?.map((qualification) => <li key={qualification}>{qualification}</li>)}</ul>
            </div>
            <svg className="portrait-wedge" viewBox="0 0 400 112" preserveAspectRatio="none" aria-hidden="true">
              <polygon points="0,78 400,20 400,112 0,112" fill="#232120" />
              <polygon points="0,78 400,20 400,28 0,86" fill="#F95C4B" />
            </svg>
            <Image src={publicAsset(advocate.image)} alt={`Portrait of ${advocate.name}`} width={382} height={512} sizes="192px" />
            <span className="portrait-location eyebrow"><span className="status-dot" /> Jalna</span>
          </article>
        );
      })}
    </div>
  );
}

export function ChambersDetails({ home = false }) {
  const addressIcon = home ? <HomeIcon name="location_on" size={21} /> : <MapPin size={20} aria-hidden="true" />;
  const hoursIcon = home ? <HomeIcon name="schedule" size={21} /> : <Clock3 size={20} aria-hidden="true" />;
  const phoneIcon = home ? <HomeIcon name="call" size={21} /> : <Phone size={20} aria-hidden="true" />;
  const mailIcon = home ? <HomeIcon name="mail" size={21} /> : <Mail size={20} aria-hidden="true" />;
  return (
    <dl className="chambers-details">
      <div>{addressIcon}<dt>{home ? 'Office Address' : 'Address'}</dt><dd>{firm.address}</dd></div>
      <div>{hoursIcon}<dt>{home ? 'Consultation Hours' : 'Office hours'}</dt><dd>{home ? 'Monday – Saturday · 10:30 AM – 5:30 PM' : firm.hours}</dd></div>
      <div>{phoneIcon}<dt>{home ? 'Office Number' : 'Phone / WhatsApp'}</dt><dd><a href={firm.telephone}>{firm.phone}</a></dd></div>
      <div>{mailIcon}<dt>Email</dt><dd><a href={`mailto:${firm.email}`}>{firm.email}</a></dd></div>
    </dl>
  );
}

export function EditorialFooter({ currentPath }) {
  return (
    <footer className="site-footer home-footer" id="legal-notice">
      <div className="shell">
        <div className="home-footer-grid">
          <div>
            <h2>{firm.name}</h2>
            <p>A dedicated litigation and legal advisory chambers established in Jalna, Maharashtra, representing individuals, families, and businesses across District, Civil, Family, and Revenue Courts.</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className="eyebrow">Navigation</h2>
            {navigation.map(({ href, label, anchor = '#top' }) => <Link key={href} href={href === currentPath ? anchor : href}>{label}</Link>)}
          </nav>
          <div>
            <h2 className="eyebrow">Jalna Chambers</h2>
            <address>{firm.address}</address>
            <p>Mon–Sat · 10:30 AM – 5:30 PM · <a href={firm.telephone}>{firm.phone}</a> · <a href={`mailto:${firm.email}`}>{firm.email}</a></p>
          </div>
        </div>
        <div className="home-footer-legal">
          <p><strong>Legal Disclaimer:</strong> The content on this website is provided for general informational purposes only and does not constitute formal legal advice, solicitation, or advertisement. Accessing the website or submitting a consultation request does not establish an advocate-client relationship with {firm.name}. See <Link href="/privacy-legal">Privacy &amp; Legal</Link> for the Rule 36 disclaimer and terms of use.</p>
          <p>© 2026 {firm.name}, Jalna. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
