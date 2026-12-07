const year = document.querySelector('#ano-atual');
if (year) year.textContent = new Date().getFullYear();

const header = document.querySelector('.site-header');
const menu = document.querySelector('#menu-principal');
const toggle = document.querySelector('.menu-toggle');
const mobile = window.matchMedia('(max-width: 800px)');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

let closeTimer;

function setMenu(open, { immediate = false, restoreFocus = false } = {}) {
    window.clearTimeout(closeTimer);
    menu.removeAttribute('data-closing');
    toggle.setAttribute('aria-expanded', String(open));

    if (open || !mobile.matches) {
        menu.hidden = false;
        menu.inert = false;
        return;
    }

    if (restoreFocus) toggle.focus();
    menu.inert = true;

    if (immediate || motion.matches || menu.hidden) {
        menu.hidden = true;
        return;
    }

    menu.setAttribute('data-closing', '');
    closeTimer = window.setTimeout(() => {
        menu.hidden = true;
        menu.removeAttribute('data-closing');
    }, 180);
}

function syncViewport() {
    if (mobile.matches && menu.contains(document.activeElement)) {
        toggle.hidden = false;
        toggle.focus();
    }
    toggle.hidden = !mobile.matches;
    setMenu(false, { immediate: true });
}

header.dataset.menuReady = '';
mobile.addEventListener('change', syncViewport);
syncViewport();

toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    setMenu(open, { restoreFocus: !open });
});

header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false, { restoreFocus: true });
    }
});

const links = Array.from(menu.querySelectorAll('a[href^="#"]'));
const sections = links.map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter(({ section }) => section);
sections.sort((first, second) =>
    first.section.compareDocumentPosition(second.section) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
);

menu.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !mobile.matches) return;
    const section = document.getElementById(link.hash.slice(1));
    if (section) {
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
    }
    setMenu(false);
});

let menuFrame = 0;
let activeLink;

function updateCurrentSection() {
    menuFrame = 0;
    const readingLine = header.getBoundingClientRect().bottom + Math.min(window.innerHeight * .18, 150);
    let current = sections[0].link;

    for (const { link, section } of sections) {
        if (section.getBoundingClientRect().top <= readingLine) current = link;
    }

    const atBottom = window.scrollY > 0 &&
        Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
    if (atBottom) current = links.at(-1);

    if (current === activeLink) return;
    activeLink?.removeAttribute('aria-current');
    current.setAttribute('aria-current', 'location');
    activeLink = current;
    for (const link of links) {
        if (link !== current && link.hasAttribute('aria-current')) link.removeAttribute('aria-current');
    }
}

function scheduleSectionUpdate() {
    if (sections.length && !menuFrame) menuFrame = window.requestAnimationFrame(updateCurrentSection);
}

window.addEventListener('scroll', scheduleSectionUpdate, { passive: true });
window.addEventListener('resize', scheduleSectionUpdate);
window.addEventListener('pageshow', scheduleSectionUpdate);
scheduleSectionUpdate();

if ('IntersectionObserver' in window && 'animate' in Element.prototype) {
    const targets = document.querySelectorAll('[data-reveal]');
    const seen = new WeakSet();
    const active = new Set();
    const observer = new IntersectionObserver(entries => {
        for (const { isIntersecting, target } of entries) {
            if (!isIntersecting || motion.matches) continue;
            seen.add(target);
            observer.unobserve(target);
            if (target.contains(document.activeElement)) continue;

            const animation = target.animate([
                { opacity: .75, transform: 'translateY(10px)' },
                { opacity: 1, transform: 'none' }
            ], { duration: 520, easing: 'cubic-bezier(.22, 1, .36, 1)' });

            active.add(animation);
            const forget = () => active.delete(animation);
            animation.addEventListener('finish', forget, { once: true });
            animation.addEventListener('cancel', forget, { once: true });
        }
    }, { threshold: .06 });

    function syncReveal() {
        observer.disconnect();
        if (motion.matches) {
            for (const animation of active) animation.cancel();
        } else {
            for (const target of targets) {
                if (!seen.has(target)) observer.observe(target);
            }
        }
    }

    motion.addEventListener('change', syncReveal);
    syncReveal();
}

const techFilters = document.querySelector('.tech-filters');
const techCatalog = document.querySelector('#tech-catalog');

if (techFilters && techCatalog) {
    const filters = Array.from(techFilters.querySelectorAll('button[data-tech-filter]'));
    const groups = Array.from(techCatalog.querySelectorAll('[data-tech-category]'));
    const count = document.querySelector('#tech-count');

    function filterTechnologies(selected, announce = false) {
        const category = selected.dataset.techFilter;
        techCatalog.dataset.active = category;
        let shown = 0;

        for (const group of groups) {
            group.hidden = category !== 'all' && group.dataset.techCategory !== category;
            if (!group.hidden) shown += group.querySelectorAll('li').length;
        }
        for (const filter of filters) {
            filter.setAttribute('aria-pressed', String(filter === selected));
        }

        if (announce && count) {
            count.textContent = `${shown} ${shown === 1 ? 'tecnologia exibida' : 'tecnologias exibidas'}`;
        }
    }

    const initialFilter = filters.find(filter => filter.getAttribute('aria-pressed') === 'true');
    if (initialFilter) {
        filterTechnologies(initialFilter);
        techFilters.hidden = false;
        techFilters.addEventListener('click', event => {
            const selected = event.target.closest('button[data-tech-filter]');
            if (selected) filterTechnologies(selected, true);
        });
    }
}

function openLegacyProjectsLink() {
    if (location.hash === '#projetos' && !document.getElementById('projetos')) {
        location.replace('projects.html');
    }
}

window.addEventListener('hashchange', openLegacyProjectsLink);
openLegacyProjectsLink();
