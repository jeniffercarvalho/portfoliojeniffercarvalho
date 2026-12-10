(() => {
    const hero = document.getElementById('inicio');
    const media = hero?.querySelector('.hero-media');
    if (!media || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const slides = Array.from(media.querySelectorAll(':scope > img'));
    if (slides.length < 2) return;
    let index = 0;
    setInterval(() => {
        if (document.hidden) return;
        const next = (index + 1) % slides.length;
        if (!slides[next].complete || !slides[next].naturalWidth) return;
        slides.forEach((slide, i) => {
            slide.classList.toggle('hero-slide-hidden', i !== next);
            slide.classList.toggle('hero-slide-active', i === next);
            slide.setAttribute('aria-hidden', String(i !== next));
        });
        hero.dataset.project = slides[next].dataset.project || '';
        index = next;
    }, 6000);
})();