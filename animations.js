/**
 * KoreroAI - Scroll Animations
 * Subtle, accessible scroll-reveal animations using IntersectionObserver.
 * Fully honors prefers-reduced-motion and supports staggered children.
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  if (!animatedElements.length) return;

  // 1. Check prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // Reveal all elements immediately without animation
    animatedElements.forEach((el) => {
      el.classList.add('visible');
      const children = el.querySelectorAll('.animate-child');
      children.forEach((child) => child.classList.add('visible'));
    });
    return;
  }

  // Fallback for older browsers without IntersectionObserver
  if (!('IntersectionObserver' in window)) {
    animatedElements.forEach((el) => {
      el.classList.add('visible');
      const children = el.querySelectorAll('.animate-child');
      children.forEach((child) => child.classList.add('visible'));
    });
    return;
  }

  // Helper: Setup stagger transitions on child elements
  const setupStagger = (parent) => {
    const children = parent.querySelectorAll('.animate-child');
    children.forEach((child, index) => {
      child.style.transitionDelay = `${index * 100}ms`;
    });
  };

  // 2. Create IntersectionObserver
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = entry.target;

        // Apply stagger delay to children if present
        setupStagger(target);

        // Trigger reveal animation
        target.classList.add('visible');

        // Once visible, unobserve (do not re-animate)
        obs.unobserve(target);
      }
    });
  }, observerOptions);

  // 3. Observe all animated elements
  animatedElements.forEach((el) => {
    observer.observe(el);
  });
});
