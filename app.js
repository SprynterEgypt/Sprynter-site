// Sprynter — shared interactions

// Scrolled nav
const nav = document.querySelector('.nav');
const onScroll = () => {
  if (!nav) return;
  nav.classList.toggle('is-scrolled', window.scrollY > 8);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile nav toggle
const toggle = document.querySelector('.nav__toggle');
if (toggle && nav) {
  toggle.addEventListener('click', () => nav.classList.toggle('is-open'));
  nav.querySelectorAll('.nav__links a').forEach(a => {
    a.addEventListener('click', () => nav.classList.remove('is-open'));
  });
}

// Calendly popup launcher (any element with [data-calendly])
const CALENDLY_URL = 'https://calendly.com/sprynter-info/30min?hide_event_type_details=1&hide_gdpr_banner=1';
document.querySelectorAll('[data-calendly]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    if (window.Calendly) {
      window.Calendly.initPopupWidget({ url: CALENDLY_URL });
    } else {
      window.location.href = 'contact.html';
    }
  });
});
