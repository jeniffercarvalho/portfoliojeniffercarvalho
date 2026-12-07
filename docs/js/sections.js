// Progressive enhancement: content remains available without JavaScript.
(() => {
    const root = document.querySelector('.portfolio-sections');
    if (!root || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const groups = root.querySelectorAll('.services-list, .qualification-grid, .experience-grid, .tech-groups');
    const running = new Set();
    const observer = new IntersectionObserver(entries => {
        for (const {target,isIntersecting} of entries) {
            if (!isIntersecting) continue;
            observer.unobserve(target);
            if (reduced.matches) continue;
            if (target.classList.contains('experience-grid')) target.classList.add('timeline-reveal');
            [...target.children].forEach((item,index) => {
                const a = item.animate([{opacity:.72,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:560,delay:Math.min(index*75,375),easing:'cubic-bezier(.22,1,.36,1)'});
                running.add(a);
                a.onfinish = a.oncancel = () => running.delete(a);
            });
        }
    },{threshold:.08});
    groups.forEach(group => observer.observe(group));
    reduced.addEventListener('change',() => { if (reduced.matches) running.forEach(a => a.cancel()); });
})();