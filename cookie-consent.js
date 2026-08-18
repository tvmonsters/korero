/**
 * KoreroAI - Cookie Consent Banner
 * Manages cookie preferences, localStorage persistence, and script enablement.
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY = 'koreroai_cookie_consent';
  const banner = document.getElementById('cookie-banner');
  const btnAccept = document.getElementById('cookie-accept');
  const btnReject = document.getElementById('cookie-reject');
  const btnCustomize = document.getElementById('cookie-customize');
  const btnSave = document.getElementById('cookie-save');
  const customizePanel = document.getElementById('cookie-customize-panel');
  const analyticsCheckbox = document.getElementById('cookie-analytics');
  const marketingCheckbox = document.getElementById('cookie-marketing');

  if (!banner) return;

  /**
   * Hide the cookie banner with transition
   */
  function hideBanner() {
    banner.classList.remove('visible');
    setTimeout(() => {
      banner.setAttribute('aria-hidden', 'true');
    }, 300);
  }

  /**
   * Show the cookie banner
   */
  function showBanner() {
    banner.setAttribute('aria-hidden', 'false');
    banner.classList.add('visible');
  }

  /**
   * Enable optional analytics/marketing cookies or tracking scripts
   */
  function enableOptionalCookies() {
    // Enable Google Analytics or other optional scripts here
    console.log('Optional cookies enabled based on user consent');
  }

  /**
   * Save consent object to localStorage
   * @param {Object} consent
   */
  function saveConsent(consent) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    } catch (e) {
      console.warn('Unable to access localStorage for cookie consent', e);
    }
  }

  /**
   * Load consent object from localStorage
   * @returns {Object|null}
   */
  function getConsent() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      console.warn('Unable to read cookie consent from localStorage', e);
      return null;
    }
  }

  // 1. Initial load check
  const existingConsent = getConsent();

  if (!existingConsent) {
    // No consent stored, show the cookie banner after 1 second delay
    setTimeout(() => {
      showBanner();
    }, 1000);
  } else {
    // Previously given consent: activate optional scripts if consented
    if (existingConsent.analytics || existingConsent.marketing) {
      enableOptionalCookies();
    }
  }

  // 2. Accept All
  if (btnAccept) {
    btnAccept.addEventListener('click', () => {
      const consent = {
        essential: true,
        analytics: true,
        marketing: true,
        timestamp: Date.now()
      };
      saveConsent(consent);
      hideBanner();
      enableOptionalCookies();
    });
  }

  // 3. Reject Optional
  if (btnReject) {
    btnReject.addEventListener('click', () => {
      const consent = {
        essential: true,
        analytics: false,
        marketing: false,
        timestamp: Date.now()
      };
      saveConsent(consent);
      hideBanner();
    });
  }

  // 4. Customize Panel Toggle
  if (btnCustomize && customizePanel) {
    btnCustomize.addEventListener('click', () => {
      const isHidden = customizePanel.hasAttribute('hidden');
      if (isHidden) {
        customizePanel.removeAttribute('hidden');
        btnCustomize.setAttribute('aria-expanded', 'true');
      } else {
        customizePanel.setAttribute('hidden', '');
        btnCustomize.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 5. Save Preferences
  if (btnSave) {
    btnSave.addEventListener('click', () => {
      const isAnalyticsChecked = analyticsCheckbox ? analyticsCheckbox.checked : false;
      const isMarketingChecked = marketingCheckbox ? marketingCheckbox.checked : false;

      const consent = {
        essential: true,
        analytics: isAnalyticsChecked,
        marketing: isMarketingChecked,
        timestamp: Date.now()
      };

      saveConsent(consent);
      hideBanner();

      if (consent.analytics || consent.marketing) {
        enableOptionalCookies();
      }
    });
  }
});
