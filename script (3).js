// Resume interactivity — kept minimal and progressively enhanced.
// The page is fully readable and usable with this file absent.

document.addEventListener('DOMContentLoaded', () => {
  const printButton = document.getElementById('printButton');
  if (printButton) {
    printButton.addEventListener('click', () => window.print());
  }

  // Animate skill bars in from 0 on first load, unless the person
  // has asked for reduced motion.
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fills = document.querySelectorAll('.skill-bars__fill');

  if (!prefersReducedMotion && fills.length) {
    fills.forEach((fill) => {
      const targetWidth = fill.style.width;
      fill.style.width = '0%';
      fill.style.transition = 'width 700ms ease';
    });

    // Reveal once the skills panel scrolls into view.
    const skillsPanel = document.getElementById('skills-panel');
    if (skillsPanel && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            fills.forEach((fill) => {
              fill.style.width = fill.getAttribute('data-width') || fill.style.width;
            });
            observer.disconnect();
          }
        });
      }, { threshold: 0.3 });
      observer.observe(skillsPanel);
    }
  }
});

// Store the original inline widths as data attributes so the
// IntersectionObserver callback above can restore them correctly,
// even though we already read them once before zeroing out.
document.querySelectorAll('.skill-bars__fill').forEach((fill) => {
  fill.setAttribute('data-width', fill.style.width);
});
