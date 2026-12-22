'use client';

import { useEffect } from 'react';

function removeHashFromUrl() {
  if (!window.location.hash) return;
  window.history.replaceState(
    window.history.state,
    '',
    `${window.location.pathname}${window.location.search}`,
  );
}

function navigateToId(id) {
  const destination = document.getElementById(id);
  if (!destination) return false;

  destination.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start',
  });

  if (!destination.matches('a, button, input, select, textarea, [tabindex]')) {
    destination.setAttribute('tabindex', '-1');
  }
  destination.focus({ preventScroll: true });
  removeHashFromUrl();
  return true;
}

export default function InPageLinkNavigation() {
  useEffect(() => {
    if (window.location.hash) {
      const id = decodeURIComponent(window.location.hash.slice(1));
      window.requestAnimationFrame(() => {
        if (!navigateToId(id)) {
          window.setTimeout(() => {
            if (!navigateToId(id)) removeHashFromUrl();
          }, 50);
        }
      });
    }

    const handleClick = (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;

      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;

      const id = decodeURIComponent(hash.slice(1));
      event.preventDefault();

      window.requestAnimationFrame(() => {
        if (navigateToId(id)) return;
        window.setTimeout(() => {
          if (!navigateToId(id)) removeHashFromUrl();
        }, 50);
      });
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return null;
}
