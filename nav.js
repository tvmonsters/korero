/**
 * KoreroAI - Navigation JavaScript
 * Accessible navigation with mobile hamburger toggle, active link detection,
 * scroll shadow states, and smooth anchor scrolling.
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const navHeader = document.querySelector('.nav');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  // 1. Mobile Hamburger Toggle
  if (navToggle && navHeader) {
    const toggleMenu = (open) => {
      const isOpen = typeof open === 'boolean' ? open : !navHeader.classList.contains('open');
      navHeader.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    };

    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    // Close menu when clicking a navigation link (on mobile)
    if (navLinks) {
      const links = navLinks.querySelectorAll('a');
      links.forEach((link) => {
        link.addEventListener('click', () => {
          if (navHeader.classList.contains('open')) {
            toggleMenu(false);
          }
        });
      });
    }

    // Close menu when clicking outside the navigation header
    document.addEventListener('click', (e) => {
      if (navHeader.classList.contains('open') && !navHeader.contains(e.target)) {
        toggleMenu(false);
      }
    });

    // Close menu on Escape key for keyboard accessibility
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navHeader.classList.contains('open')) {
        toggleMenu(false);
        navToggle.focus();
      }
    });
  }

  // 2. Active Page Highlighting
  if (navLinks) {
    const rawPath = window.location.pathname;
    let currentPath = rawPath.substring(rawPath.lastIndexOf('/') + 1);
    if (!currentPath || currentPath === '') {
      currentPath = 'index.html';
    }

    const links = navLinks.querySelectorAll('a');
    links.forEach((link) => {
      const href = link.getAttribute('href');
      if (href) {
        const linkPath = href.split('#')[0].split('?')[0];
        if (
          linkPath === currentPath ||
          (currentPath === 'index.html' && (linkPath === '' || linkPath === './' || linkPath === 'index.html'))
        ) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        }
      }
    });
  }

  // 3. Scroll Behavior (subtle shadow when scrolled past 10px)
  if (navHeader) {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      navHeader.classList.toggle('scrolled', isScrolled);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Check initial scroll position on load
    handleScroll();
  }

  // 4. Smooth Scrolling for anchor links
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();

        targetElement.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start'
        });

        // Set focus to the target element for screen readers & keyboard navigation
        if (!targetElement.hasAttribute('tabindex')) {
          targetElement.setAttribute('tabindex', '-1');
        }
        targetElement.focus({ preventScroll: true });

        // Update URL hash without jarring jump
        if (history.pushState) {
          history.pushState(null, '', targetId);
        } else {
          window.location.hash = targetId;
        }
      }
    });
  });
});
