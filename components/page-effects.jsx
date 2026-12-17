'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { firm } from '../lib/site';

let introPlayed = false;

function ChambersSeal() {
  return (
    <svg className="home-loader-seal" viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <g className="loader-seal-outer">
        <circle cx="100" cy="100" r="90" stroke="#CBC6BA" strokeOpacity=".25" strokeDasharray="3 5" />
        <circle cx="100" cy="100" r="82" stroke="#F3F0E7" strokeOpacity=".2" />
        <path d="M100 6v8m0 172v8M6 100h8m172 0h8" stroke="#F95C4B" strokeWidth="2" />
      </g>
      <circle className="loader-seal-inner" cx="100" cy="100" r="68" stroke="#F95C4B" strokeOpacity=".4" strokeDasharray="14 8" />
      <path d="M72 150h56" stroke="#F3F0E7" strokeWidth="2" strokeLinecap="square" />
      <path d="M80 144h40" stroke="#CBC6BA" strokeWidth="1.5" strokeLinecap="square" />
      <path className="loader-pillar" d="M100 52v92" stroke="#F3F0E7" strokeWidth="2" />
      <circle className="loader-apex" cx="100" cy="52" r="4" fill="#F95C4B" />
      <g className="loader-beam">
        <path d="M48 64h104" stroke="#F3F0E7" strokeWidth="2" strokeLinecap="round" />
        <circle cx="100" cy="64" r="3" fill="#2A2529" stroke="#F3F0E7" strokeWidth="1.5" />
        <circle cx="54" cy="64" r="2" fill="#F95C4B" />
        <circle cx="146" cy="64" r="2" fill="#F95C4B" />
        <g className="loader-pan-left">
          <path d="m40 98 14-34 14 34" stroke="#CBC6BA" strokeWidth="1.1" />
          <path d="M36 98Q54 111 72 98Z" fill="#F95C4B" fillOpacity=".22" stroke="#F3F0E7" strokeWidth="1.4" />
        </g>
        <g className="loader-pan-right">
          <path d="m132 98 14-34 14 34" stroke="#CBC6BA" strokeWidth="1.1" />
          <path d="M128 98Q146 111 164 98Z" fill="#F95C4B" fillOpacity=".22" stroke="#F3F0E7" strokeWidth="1.4" />
        </g>
      </g>
    </svg>
  );
}

const revealSelector = '.section-intro, .home-advocate, .mode-card, .showcase-grid .practice-card, .step-card, .consultation-split > article, .language-grid, [data-page-reveal]';

export function PageEffects({ children, className, as: Element = 'div' }) {
  const [phase, setPhase] = useState('initial');
  const [playIntro, setPlayIntro] = useState(false);
  const page = useRef(null);
  const percent = useRef(null);
  const loaderFill = useRef(null);
  const scrollFill = useRef(null);
  const shouldPlay = useRef(null);

  useLayoutEffect(() => {
    if (shouldPlay.current === null) {
      const navigation = performance.getEntriesByType('navigation')[0];
      const directVisit = !navigation || new URL(navigation.name).pathname === window.location.pathname;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      shouldPlay.current = directVisit && !introPlayed && !reducedMotion;
      introPlayed = true;
    }
    if (shouldPlay.current) {
      setPlayIntro(true);
      setPhase('loading');
    } else {
      setPhase('ready');
    }
  }, []);

  useEffect(() => {
    if (phase === 'exiting') {
      const timeout = window.setTimeout(() => setPhase('ready'), 850);
      return () => window.clearTimeout(timeout);
    }
    if (phase !== 'loading') return;

    const started = performance.now();
    let frame;
    let fullSince;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function skipIntro(event) {
      if (event.matches || event.key === 'Tab' || event.key === 'Escape') {
        setPlayIntro(false);
        setPhase('ready');
      }
    }

    function update(now) {
      const elapsed = now - started;
      const complete = elapsed >= 850 && (document.readyState === 'complete' || elapsed >= 1450);
      const progress = complete ? 100 : Math.min(96, Math.floor(elapsed / 850 * 100));
      percent.current.textContent = String(progress).padStart(2, '0');
      loaderFill.current.style.transform = `scaleX(${progress / 100})`;
      if (complete) fullSince ??= now;
      if (fullSince !== undefined && now - fullSince >= 250) {
        setPhase('exiting');
        return;
      }
      frame = requestAnimationFrame(update);
    }

    frame = requestAnimationFrame(update);
    motion.addEventListener('change', skipIntro);
    window.addEventListener('keydown', skipIntro);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener('change', skipIntro);
      window.removeEventListener('keydown', skipIntro);
    };
  }, [phase]);

  useEffect(() => {
    const root = page.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const heroArt = root.querySelector('.hero-art');
    const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.dataset.homeVisible = '';
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.14, rootMargin: '0px 0px -16px 0px' }) : null;

    function observeTarget(target) {
      if (target.hasAttribute('data-home-visible')) return;
      target.dataset.pagePending = '';
      observer.observe(target);
    }

    const additions = observer && typeof MutationObserver === 'function' ? new MutationObserver((records) => {
      for (const { addedNodes } of records) {
        for (const node of addedNodes) {
          if (!(node instanceof HTMLElement)) continue;
          if (node.matches(revealSelector)) observeTarget(node);
          node.querySelectorAll(revealSelector).forEach(observeTarget);
        }
      }
    }) : null;

    if (observer && !motion.matches) {
      root.dataset.homeReveals = '';
      root.querySelectorAll(revealSelector).forEach(observeTarget);
      additions?.observe(root, { childList: true, subtree: true });
    }

    let frame;
    function updateScroll() {
      const distance = Math.max(0, window.scrollY);
      const available = document.documentElement.scrollHeight - window.innerHeight;
      const progress = available > 0 ? Math.min(1, distance / available) : 0;
      scrollFill.current.style.transform = `scaleX(${progress})`;
      heroArt?.style.setProperty('--hero-parallax', motion.matches ? '0px' : `${Math.min(distance, 850) * .08}px`);
      frame = undefined;
    }

    function scheduleScroll() {
      frame ??= requestAnimationFrame(updateScroll);
    }

    updateScroll();
    window.addEventListener('scroll', scheduleScroll, { passive: true });
    window.addEventListener('resize', scheduleScroll);
    motion.addEventListener('change', scheduleScroll);
    const layoutObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(scheduleScroll) : null;
    layoutObserver?.observe(root);
    return () => {
      observer?.disconnect();
      additions?.disconnect();
      layoutObserver?.disconnect();
      if (frame !== undefined) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleScroll);
      window.removeEventListener('resize', scheduleScroll);
      motion.removeEventListener('change', scheduleScroll);
    };
  }, []);

  const loading = phase === 'loading';
  const showingLoader = phase !== 'ready';
  return (
    <>
      {showingLoader && (
        <div className="home-loader" data-phase={phase} role="status" aria-label={`Loading ${firm.name}`} aria-hidden={phase === 'exiting' || undefined}>
          <ChambersSeal />
          <div aria-hidden="true">
            <p className="home-loader-brand">{firm.name}</p>
            <p className="home-loader-docket mono"><span className="status-dot" /><span>Chambers Docket // <span ref={percent}>00</span>%</span></p>
          </div>
          <div className="home-loader-track" aria-hidden="true"><span ref={loaderFill} /></div>
        </div>
      )}
      <div className="home-reading-progress" aria-hidden="true"><span ref={scrollFill} /></div>
      <Element className={className} id="top" ref={page} inert={loading || undefined} data-page-effects="" data-home-intro={playIntro ? phase : undefined}>
        {children}
      </Element>
    </>
  );
}
