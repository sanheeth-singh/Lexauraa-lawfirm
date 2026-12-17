'use client';

import Image from 'next/image';
import { normalizePath, publicAsset } from '../lib/paths';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { navigation } from '../lib/site';
import { HomeIcon } from './home-icon';

export function Header() {
  const pathname = normalizePath(usePathname());
  const [isOpen, setOpen] = useState(false);
  const toggle = useRef(null);
  const home = pathname === '/';
  const bookingHref = home ? '#consultation' : '/contact#inquiry-form';

  function closeOnEscape(event) {
    if (event.key === 'Escape' && isOpen) {
      setOpen(false);
      toggle.current?.focus();
    }
  }

  return (
    <header className="site-header home-header" onKeyDown={closeOnEscape}>
      <div className="shell header-inner">
        <Link className="brand" href={home ? '#top' : '/'} onClick={() => setOpen(false)}>
          <Image src={publicAsset('/media/monogram.svg')} alt="" width={28} height={28} />
          <span><strong>LEXAURAA</strong><small>LAW FIRM · JALNA</small></span>
        </Link>
        <button
          ref={toggle}
          type="button"
          className="icon-button menu-toggle"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isOpen}
          aria-controls="site-navigation"
          onClick={() => setOpen(!isOpen)}
        >
          <HomeIcon name={isOpen ? 'close' : 'menu'} size={20} />
        </button>
        <nav id="site-navigation" aria-label="Main navigation" className={isOpen ? 'site-nav is-open' : 'site-nav'}>
          {navigation.map(({ href, label, anchor = '#top' }) => (
            <Link key={href} href={pathname === href ? anchor : href} aria-current={pathname === href ? 'page' : undefined} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link href={bookingHref} className="button button-cream nav-mobile-cta" onClick={() => setOpen(false)}>
            Book Consultation
          </Link>
        </nav>
        <Link className="button button-cream header-cta" href={bookingHref}><span className="status-dot" />Book Consultation</Link>
      </div>
    </header>
  );
}
