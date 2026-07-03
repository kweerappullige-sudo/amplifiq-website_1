// ============================================================
// AMPLIFIQ — shared interactions
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.nav-mobile');
  if(toggle && mobileNav){
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('is-open');
      mobileNav.classList.toggle('is-open');
      document.body.style.overflow = mobileNav.classList.contains('is-open') ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        toggle.classList.remove('is-open');
        mobileNav.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  // Generate waveform bars
  document.querySelectorAll('.waveform[data-bars]').forEach(wf => {
    const count = parseInt(wf.dataset.bars, 10) || 24;
    for(let i=0;i<count;i++){
      const bar = document.createElement('div');
      bar.className = 'bar';
      const h = 20 + Math.round(Math.sin(i * 0.7) * 15) + Math.round(Math.random()*25);
      bar.style.height = Math.max(10, h) + '%';
      bar.style.animationDelay = (i * 0.06) + 's';
      bar.style.animationDuration = (1.2 + Math.random()*1.2) + 's';
      wf.appendChild(bar);
    }
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // Contact form (static demo — no backend)
  const form = document.querySelector('#contact-form');
  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.querySelector('#form-status');
      if(status){
        status.textContent = "Thank you — your enquiry has been received. Our team will respond within one business day.";
        status.style.color = '#E9556A';
      }
      form.reset();
    });
  }

});
