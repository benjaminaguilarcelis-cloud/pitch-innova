window.LVCore = {
  setupProgress() {
    const bar = document.querySelector('.progress');
    if (!bar) return;
    gsap.to(bar, { width: '100%', ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.2 }});
  },
  animateCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
      const target = Number(el.dataset.count || 0);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      gsap.fromTo(el, { innerText: 0 }, {
        innerText: target, duration: 1.4, snap: { innerText: 1 }, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        onUpdate() { el.innerText = prefix + Number(el.innerText).toLocaleString('es-CL') + suffix; }
      });
    });
  },
  reveal() {
    gsap.utils.toArray('[data-reveal]').forEach(el => {
      gsap.from(el, { y: 34, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%' }});
    });
  },
  pinSections() {
    gsap.utils.toArray('[data-pin]').forEach(sec => {
      ScrollTrigger.create({ trigger: sec, start: 'top top', end: '+=70%', pin: true, scrub: 1 });
    });
  }
};
