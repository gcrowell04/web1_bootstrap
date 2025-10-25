// mark current nav item active by pathname
(function () {
  const idMap = {
    '/': 'nav-home',
    '/index.html': 'nav-home',
    '/pricing.html': 'nav-pricing',
    '/about.html': 'nav-about',
    '/contact.html': 'nav-contact'
  };

  const path = location.pathname.replace(/\/+$/, '') || '/';
  const key = Object.keys(idMap).find(k => k === path || path.endsWith(k.replace(/^\//, '')));
  const activeId = idMap[key || '/'];
  if (activeId) {
    const el = document.getElementById(activeId);
    if (el) el.classList.add('active');
  }

  // footer year and back-to-top
  const f = document.getElementById('footerYear');
  if (f) f.textContent = new Date().getFullYear();
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => { if (backToTop) backToTop.style.display = window.scrollY > 300 ? 'inline-block' : 'none'; });
  if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // demo subscribe handler
  window.subscribeHandler = function(){
    const email = document.getElementById('emailInput')?.value?.trim();
    if (!email) return alert('Please enter an email.');
    alert('Demo: subscribed ' + email);
  };

  // demo contact handler
  window.contactHandler = function(){
    const name = document.getElementById('contactName')?.value?.trim();
    const email = document.getElementById('contactEmail')?.value?.trim();
    const message = document.getElementById('contactMessage')?.value?.trim();
    if (!name || !email || !message) return alert('Please complete all fields.');
    alert('Demo: message sent. Replace with real endpoint.');
    document.getElementById('contactForm')?.reset();
  };
})();
