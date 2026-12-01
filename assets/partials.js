// Shared footer HTML injected into every page.
document.addEventListener('DOMContentLoaded', () => {
  const footer = document.querySelector('[data-footer]');
  if (footer) {
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="about">
            <div class="brand">
              <span class="brand-mark">PF</span>
              <span>Peak Prime Flux LLC</span>
            </div>
            <p>
              A Florida-registered Limited Liability Company publishing a
              subscription library of digital health and wellness guides.
            </p>
          </div>
          <div>
            <h4>Plans</h4>
            <ul>
              <li><a href="/pricing">Pricing</a></li>
              <li><a href="/#guides">What we publish</a></li>
              <li><a href="/#how">How it works</a></li>
              <li><a href="/faq">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="/about">About</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="mailto:admin@peakprimefluxllc.online">Email support</a></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><a href="/terms">Terms of Service</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/refund">Refund Policy</a></li>
              <li><a href="/disclaimer">Health Disclaimer</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <div>© 2026 Peak Prime Flux LLC — All rights reserved.</div>
          <div>Florida LLC · Doc. L26000214226 · EIN 36-5177446 · St. Petersburg, FL 33702</div>
        </div>
      </div>
    `;
  }

  // Highlight active nav link
  const path = location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.nav-links a').forEach((a) => {
    const href = a.getAttribute('href');
    if (!href) return;
    const hrefPath = href.split('#')[0].replace(/\/$/, '') || '/';
    if (hrefPath === path) a.classList.add('active');
  });
});
