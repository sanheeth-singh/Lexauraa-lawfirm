import Image from 'next/image';
import { publicAsset } from '../lib/paths';
import Link from 'next/link';
import { HomeIcon } from '../components/home-icon';
import { HomeWords } from '../components/home-words';
import { PageEffects } from '../components/page-effects';
import { firm } from '../lib/site';
import './not-found.css';

export const metadata = {
  title: { absolute: `${firm.name} — 404 Record Not Found | Jalna, Maharashtra` },
};

export default function NotFound() {
  return (
    <PageEffects as="main" className="not-found">
      <Image className="not-found-ring" src={publicAsset('/media/justice-ring.svg')} alt="" width={384} height={384} aria-hidden="true" />
      <article className="not-found-card effects-intro">
        <span className="not-found-corners" aria-hidden="true" />
        <p className="not-found-docket mono"><span className="status-dot" />{firm.name} · Docket 404</p>
        <div className="not-found-heading">
          <span className="not-found-emblem"><HomeIcon name="balance" size={24} /></span>
          <span className="not-found-number" aria-hidden="true">404</span>
          <h1><HomeWords text="This Record Could Not Be Located" /></h1>
        </div>
        <p className="not-found-explanation">The chambers brief, practice note, or web address you followed may have been moved, renamed, or is no longer active.</p>
        <div className="not-found-action">
          <Link className="button" href="/"><HomeIcon name="home" size={24} />Return to Homepage</Link>
        </div>
      </article>
    </PageEffects>
  );
}
